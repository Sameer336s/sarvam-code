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

function json(statusCode, data) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
    body: JSON.stringify(data),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      ...json(405, { error: "Method not allowed." }),
      headers: { ...json(405, {}).headers, Allow: "POST" },
    };
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return json(503, { error: "Sarvam is not configured. Set SARVAM_API_KEY in Netlify environment variables." });
  }

  let body;
  try {
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body || "", "base64").toString("utf8")
      : event.body;
    body = JSON.parse(rawBody || "");
  } catch {
    return json(400, { error: "Request body must be valid JSON." });
  }

  const { model, messages } = body || {};
  if (!MODELS.has(model)) {
    return json(400, { error: "Choose a supported Sarvam chat model." });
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
    return json(400, { error: "Provide up to 40 valid chat messages." });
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
      return json(upstream.status, {
        error: result?.error?.message || result?.message || "Sarvam API request failed.",
      });
    }

    const reply = result?.choices?.[0]?.message?.content;
    if (typeof reply !== "string") {
      return json(502, { error: "Sarvam returned an unexpected response." });
    }
    return json(200, { reply, usage: result.usage || null });
  } catch (error) {
    return json(502, {
      error: error.name === "TimeoutError" ? "Sarvam request timed out." : "Could not reach Sarvam API.",
    });
  }
};
