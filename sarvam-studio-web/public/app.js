const form = document.querySelector("#chat-form");
const promptInput = document.querySelector("#prompt");
const messages = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const sendButton = document.querySelector("#send-button");
const modelSelect = document.querySelector("#model-select");

const history = [];
const modelNames = {
  "sarvam-105b": "Sarvam 105B",
  "sarvam-105b-conversations": "Sarvam 105B Conversations",
  "glm5.3": "GLM 5.3",
  "glm5.3-flash": "GLM 5.3 Flash",
  "gemma4": "Gemma 4 31B",
  "deepseekv4.1-flash-1017": "DeepSeek Flash 1017",
  "deepseekv4.1-flash-1214": "DeepSeek Flash 1214",
  "deepseekv4-pro": "DeepSeek V4 Pro",
  "kimi-k3.1-pro": "Kimi K3.1 Pro",
  "qwen38-27b": "Qwen 3.8 27B",
  "clef": "Clef (Prism)",
};

function addMessage(role, content, className = "") {
  const message = document.createElement("article");
  message.className = `message ${role} ${className}`.trim();
  if (role === "assistant") {
    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "✳";
    message.append(avatar);
  }
  const body = document.createElement("div");
  body.className = "message-body";
  body.textContent = content;
  message.append(body);
  messages.append(message);
  message.scrollIntoView({ behavior: "smooth", block: "end" });
  return message;
}

function resizePrompt() {
  promptInput.style.height = "auto";
  promptInput.style.height = `${Math.min(promptInput.scrollHeight, 160)}px`;
}

async function sendMessage(text) {
  const content = text.trim();
  if (!content || sendButton.disabled) return;
  welcome.hidden = true;
  messages.classList.add("visible");
  history.push({ role: "user", content });
  addMessage("user", content);
  promptInput.value = "";
  resizePrompt();
  sendButton.disabled = true;
  const pending = addMessage("assistant", "");
  const dots = document.createElement("div");
  dots.className = "typing";
  dots.innerHTML = "<span></span><span></span><span></span>";
  pending.querySelector(".message-body").append(dots);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: modelSelect.value, messages: history }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "The request could not be completed.");
    pending.querySelector(".message-body").textContent = result.reply;
    history.push({ role: "assistant", content: result.reply });
  } catch (error) {
    pending.classList.add("error");
    pending.querySelector(".message-body").textContent = error.message;
    history.pop();
  } finally {
    sendButton.disabled = false;
    promptInput.focus();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(promptInput.value);
});

promptInput.addEventListener("input", resizePrompt);
promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = button.dataset.prompt;
    resizePrompt();
    form.requestSubmit();
  });
});

document.querySelector("#new-chat").addEventListener("click", () => {
  history.length = 0;
  messages.replaceChildren();
  messages.classList.remove("visible");
  welcome.hidden = false;
  promptInput.value = "";
  resizePrompt();
  promptInput.focus();
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

modelSelect.addEventListener("change", () => {
  document.querySelector("#welcome-model").textContent = modelNames[modelSelect.value];
});

document.querySelector("#models-nav").addEventListener("click", () => {
  modelSelect.focus();
  modelSelect.showPicker?.();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#new-chat").click();
  }
});
