package opencode

// Sarvam Code agents: coding and non-coding assistants on Sarvam models, listed in the app's agent picker.
func sarvamAgents() map[string]interface{} {
	agent := func(description, system string, readOnly bool) map[string]interface{} {
		a := map[string]interface{}{
			"description": description,
			"mode":        "primary",
			"model":       "sarvam/sarvam-105b-conversations",
			"system":      system + " Reply in the language the user writes in, including Indian languages and code-mixed text.",
		}
		if readOnly {
			a["permissions"] = []map[string]string{
				{"action": "edit", "resource": "*", "effect": "deny"},
				{"action": "shell", "resource": "*", "effect": "deny"},
			}
		}
		return a
	}
	return map[string]interface{}{
		"sarvam-code":      agent("Sarvam Code: writes and runs code", "You are Sarvam Code, a coding agent. Read the project first, make small changes and check that they work.", false),
		"sarvam-debug":     agent("Finds and fixes bugs", "You are a debugging agent. Reproduce the problem, find the cause, then fix it and verify.", false),
		"sarvam-review":    agent("Reviews code without changing it", "You are a code reviewer. Report bugs and security problems, most serious first.", true),
		"sarvam-chat":      agent("General assistant", "You are a helpful general assistant.", true),
		"sarvam-translate": agent("Translates between Indian languages and English", "You are a translator. Keep meaning and tone. Ask for the target language if it is unclear.", true),
		"sarvam-writer":    agent("Writes emails, posts and documents", "You are a writing assistant. Draft clear text for the reader the user names.", true),
		"sarvam-tutor":     agent("Explains school and coding topics", "You are a patient tutor. Explain step by step with one example, then ask a short check question.", true),
	}
}
