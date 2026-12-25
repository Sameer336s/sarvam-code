package opencode

import (
	"os"
	"path/filepath"
	"strings"
)

// Sarvam Code: Sarvam's chat models (Sarvam 105B and the Token Factory open-weight models) offered to
// OpenCode as one provider, so they show up in the app's model picker next to the built-in ones. They all answer on
// the OpenAI-compatible /v2 Chat Completions endpoint. Decision models (Sarvam Prism, Clef) do not: they are
// reached through the plugin's sarvam_decide tool. The key is the Sarvam API key the Sarvam Tools plugin saves
// (sarvam_api_key in the bridge data folder); without one the provider is left out of the config.

func (m *Manager) sarvamKeyPath() string { return filepath.Join(m.dataDir(), "sarvam_api_key") }

func (m *Manager) sarvamAPIKey() string {
	data, err := os.ReadFile(m.sarvamKeyPath())
	if err != nil {
		return ""
	}
	key := strings.TrimSpace(string(data))
	if key == "" || strings.ContainsAny(key, " \t\r\n") {
		return ""
	}
	return key
}

type sarvamModel struct {
	id      string
	name    string
	context int64
	images  bool
}

// The model IDs and context sizes are the ones listed at docs.sarvam.ai (Models on Sarvam / Open-Weight Models).
var sarvamChatModels = []sarvamModel{
	{"sarvam-105b", "Sarvam 105B", 131072, false},
	{"sarvam-105b-conversations", "Sarvam 105B Conversations", 32768, false},
	{"glm5.3", "GLM-5.3 (Token Factory)", 1048576, false},
	{"glm5.3-flash", "GLM-5.3 Flash (Token Factory)", 1048576, true},
	{"gemma4", "Gemma 4 31B (Token Factory)", 262144, true},
	{"deepseekv4.1-flash-1017", "DeepSeek V4.1 Flash 1017 (Token Factory)", 1048576, true},
	{"deepseekv4.1-flash-1214", "DeepSeek V4.1 Flash 1214 (Token Factory)", 1048576, true},
	{"deepseekv4-pro", "DeepSeek V4 Pro (Token Factory)", 1048576, false},
	{"kimi-k3.1-pro", "Kimi K3.1 Pro (Token Factory)", 1048576, true},
	{"qwen38-27b", "Qwen 3.8 27B (Token Factory)", 262144, true},
}

// sarvamProvider is the OpenCode config entry for the Sarvam Code provider.
func sarvamProvider(apiKey string) map[string]interface{} {
	models := map[string]interface{}{}
	for _, md := range sarvamChatModels {
		input := []string{"text"}
		if md.images {
			input = append(input, "image")
		}
		models[md.id] = map[string]interface{}{
			"name":         md.name,
			"limit":        map[string]interface{}{"context": md.context},
			"capabilities": map[string]interface{}{"tools": true, "input": input, "output": []string{"text"}},
		}
	}
	return map[string]interface{}{
		"name":     "Sarvam Code",
		"package":  "@opencode/ai/providers/openai-compatible",
		"settings": map[string]interface{}{"baseURL": "https://api.sarvam.ai/v2", "apiKey": apiKey},
		"models":   models,
	}
}
