package opencode

import (
	"encoding/json"
	"os"
	"strings"
	"testing"
)

// The default model and every Sarvam agent reference a model as "<provider id>/<model id>". If the provider is
// written under a different id, the model cannot resolve. This test reads the generated config and checks it.
func TestSarvamProviderModelResolves(t *testing.T) {
	home := t.TempDir()
	m := NewManager(home, home, "")
	if err := os.MkdirAll(m.dataDir(), 0o700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(m.sarvamKeyPath(), []byte("test-key\n"), 0o600); err != nil {
		t.Fatal(err)
	}
	if err := m.writeConfig(); err != nil {
		t.Fatal(err)
	}
	data, err := os.ReadFile(m.configPath())
	if err != nil {
		t.Fatal(err)
	}
	var cfg struct {
		Model     string `json:"model"`
		Providers map[string]struct {
			Settings map[string]interface{}            `json:"settings"`
			Models   map[string]map[string]interface{} `json:"models"`
		} `json:"providers"`
		Agents map[string]struct {
			Model string `json:"model"`
		} `json:"agents"`
	}
	if err := json.Unmarshal(data, &cfg); err != nil {
		t.Fatal(err)
	}

	resolves := func(ref string) bool {
		id, model, ok := strings.Cut(ref, "/")
		if !ok {
			return false
		}
		p, ok := cfg.Providers[id]
		return ok && p.Models[model] != nil
	}

	if cfg.Providers[sarvamProviderID].Settings["apiKey"] != "test-key" {
		t.Fatalf("sarvam provider not written under %q: %+v", sarvamProviderID, cfg.Providers)
	}
	if !resolves(cfg.Model) {
		t.Fatalf("default model %q does not resolve to a provider model", cfg.Model)
	}
	checked := 0
	for id, a := range cfg.Agents {
		if !strings.HasPrefix(id, "sarvam-") {
			continue
		}
		if !resolves(a.Model) {
			t.Fatalf("agent %q model %q does not resolve to a provider model", id, a.Model)
		}
		checked++
	}
	if checked != 7 {
		t.Fatalf("expected 7 Sarvam agents, checked %d", checked)
	}
}
