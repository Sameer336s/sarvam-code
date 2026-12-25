const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const PORT = Number(process.env.PORT) || 3000;
const MODELS = new Set([
  "sarvam-105b",
  "sarvam-105b-conversations",
  "glm5.3",
  "glm5.3-flash",
  "gemma4",
  "deepseekv4.1-flash-1017",
  "deepseekv4.1-flash-1214",
  "deepseekv4-pro",
  "kimi-k3.1-pro",
  "qwen38-27b",
  "clef",
]);
const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function loadLocalEnv() {
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || match[1] in process.env) continue;
    const value = match[2].replace(/^(['"])(.*)\1$/, "$2");
    process.env[match[1]] = value;
  }
}

loadLocalEnv();

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(data));
}

function serveStatic(request, response) {
  let requestedPath;
  try {
    requestedPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }
  const relativePath = requestedPath === "/" ? "index.html" : requestedPath.slice(1);
  const filePath = path.resolve(PUBLIC_DIR, relativePath);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500).end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-cache",
    });
    response.end(content);
  });
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request is too large."));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Request body must be valid JSON."));
      }
    });
    request.on("error", reject);
  });
}

async function handleChat(request, response) {
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    sendJson(response, 503, {
      error: "Sarvam is not configured. Add SARVAM_API_KEY to .env.local and restart the server.",
    });
    return;
  }

  let body;
  try {
    body = await readJson(request);
  } catch (error) {
    sendJson(response, 400, { error: error.message });
    return;
  }

  const model = body?.model;
  const messages = body?.messages;
  if (!MODELS.has(model)) {
    sendJson(response, 400, { error: "Choose a supported Sarvam chat model." });
    return;
  }
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 40 ||
    messages.some(
      (message) =>
        !message ||
        !["system", "user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        message.content.length > 20_000,
    )
  ) {
    sendJson(response, 400, { error: "Provide up to 40 valid chat messages." });
    return;
  }

  try {
    const upstream = await fetch("https://api.sarvam.ai/v2/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey,
      },
      body: JSON.stringify({ model, messages }),
      signal: AbortSignal.timeout(60_000),
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      sendJson(response, upstream.status, {
        error: result?.error?.message || result?.message || "Sarvam API request failed.",
      });
      return;
    }
    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string") {
      sendJson(response, 502, { error: "Sarvam returned an unexpected response." });
      return;
    }
    sendJson(response, 200, { reply, usage: result.usage || null });
  } catch (error) {
    sendJson(response, 502, {
      error: error.name === "TimeoutError" ? "Sarvam request timed out." : "Could not reach Sarvam API.",
    });
  }
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://localhost");
  if (url.pathname === "/api/chat" && request.method === "POST") {
    handleChat(request, response);
    return;
  }
  if (url.pathname.startsWith("/api/")) {
    sendJson(response, 404, { error: "API route not found." });
    return;
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }
  serveStatic(request, response);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Sarvam Studio is ready at http://localhost:${PORT}`);
});
