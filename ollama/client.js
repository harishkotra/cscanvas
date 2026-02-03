const { Ollama } = require('ollama');
const config = require('../config');

const ollama = new Ollama({ host: config.ollama.baseUrl });

async function generateResponse(model, prompt, format = null) {
    // 1. Try Chat API first (better instruction following usually)
    try {
        const params = {
            model: model,
            messages: [{ role: 'user', content: prompt }],
            options: {
                temperature: config.ollama.temperature,
                num_ctx: config.ollama.maxTokens
            },
            stream: false
        };

        // Note: We avoid 'format: json' in chat because of qwen issues seen previously.
        // We rely on the prompt to enforce JSON if needed.

        console.log(`[Ollama] Requesting Chat (Model: ${model})...`);
        const response = await ollama.chat(params);

        if (response.message?.content) {
            console.log(`[Ollama] Chat Success. Length: ${response.message.content.length}`);
            return response.message.content;
        } else {
            console.warn(`[Ollama] Chat returned empty content.`);
        }
    } catch (e) {
        console.warn(`[Ollama] Chat failed: ${e.message}`);
    }

    // 2. Fallback to Generate API
    console.log(`[Ollama] Falling back to Generate API (Model: ${model})...`);
    try {
        const params = {
            model: model,
            prompt: prompt,
            options: {
                temperature: config.ollama.temperature,
                num_ctx: config.ollama.maxTokens
            },
            stream: false
        };
        if (format) params.format = format;

        const response = await ollama.generate(params);
        return response.response;
    } catch (e) {
        console.error(`[Ollama] Generate failed: ${e.message}`);
        throw e;
    }
}

async function listModels() {
    try {
        const list = await ollama.list();
        return list.models;
    } catch (e) {
        console.error("Could not list models:", e);
        return [];
    }
}

module.exports = {
    ollama,
    generateResponse,
    listModels
};
