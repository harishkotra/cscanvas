const config = {
  ollama: {
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://127.0.0.1:11434',
    // Default model - can be overridden by UI
    defaultModel: process.env.CS_AGENT_MODEL || 'gemma3:4b',
    // Agent-specific Defaults (if not overridden)
    classifierModel: 'gemma3:4b',
    plannerModel: 'gemma3:4b',
    generatorModel: 'gemma3:4b',
    temperature: 0.1, // Very low for deterministic ASCII
    maxTokens: 4096
  },
  server: {
    port: process.env.PORT || 3000
  },
  validation: {
    maxLineWidth: 120, // Max chars per line for ASCII
    minLines: 3,
    maxLines: 100,
    allowedCharsRegex: /^[\x20-\x7E\s]+$/ // Printable ASCII + whitespace
  }
};

module.exports = config;
