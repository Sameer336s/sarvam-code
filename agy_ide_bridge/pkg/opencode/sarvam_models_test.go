package opencode

import "testing"

// Decision models are served only on /v2/systemone, so offering one in the chat picker always fails.
func TestSarvamProviderHasOnlyChatModels(t *testing.T) {
	models := sarvamProvider("k")["models"].(map[string]interface{})
	if _, ok := models["sarvam-105b"]; !ok {
		t.Fatal("sarvam-105b missing")
	}
	for _, id := range []string{"clef", "sarvam-prism"} {
		if _, ok := models[id]; ok {
			t.Fatalf("%s is not a chat model", id)
		}
	}
}
