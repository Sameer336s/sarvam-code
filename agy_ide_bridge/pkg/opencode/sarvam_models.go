package opencode

import (
	"os"
	"path/filepath"
	"strings"
)

// Sarvam Code: Sarvam's chat models (Sarvam 105B, the Token Factory open-weight models and Sarvam Prism) offered to
// OpenCode as one provider, so they show up in the app's model picker next to the built-in ones. They all answer on
// the OpenAI-compatible /v2 Chat Completions endpoint. The key is the Sarvam API key the Sarvam Tools plugin saves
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

// The model IDs and context sizes are the ones listed at docs.sarvam.ai (Models on Sarvam / Token Factory).
// Sarvam Code ships with Sarvam 105B Conversations as its one and only chat model: it is the dialogue-tuned
// Sarvam model (32K context, no reasoning) that the app's chat and voice flows are built around.
var sarvamChatModels = []sarvamModel{
	{"sarvam-105b-conversations", "Sarvam 105B Conversations", 32768, false},
}

// sarvamProviderID is the key the Sarvam provider is written under in the OpenCode config. A model reference in
// that config is "<provider id>/<model id>", so the default model and the agent models must use this same id.
const sarvamProviderID = "sarvam-code"

// sarvamDefaultModel is the model reference new chats and the Sarvam agents start on.
const sarvamDefaultModel = sarvamProviderID + "/sarvam-105b-conversations"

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
