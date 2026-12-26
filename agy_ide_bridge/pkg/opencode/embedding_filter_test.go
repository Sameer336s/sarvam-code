package opencode

import "testing"

func TestIsEmbeddingModel(t *testing.T) {
	for id, want := range map[string]bool{
		"embeddinggemma-2":       true,
		"text-embedding-3-small": true,
		"nomic-embed-text":       true,
		"sarvam-105b":            false,
		"gemma4":                 false,
		"clef":                   false,
	} {
		if got := isEmbeddingModel(id); got != want {
			t.Errorf("isEmbeddingModel(%q) = %v, want %v", id, got, want)
		}
	}
}
