const { generateResponse } = require('../ollama/client');
const prompts = require('../prompts');
const config = require('../config');

// Helper to parse JSON safely
function safeParse(text) {
    try {
        let clean = text.trim();
        // aggressively strip markdown
        clean = clean.replace(/```json/g, '').replace(/```/g, '');
        return JSON.parse(clean);
    } catch (e) {
        // pattern match fallback
        const match = text.match(/\{[\s\S]*\}/);
        if (match) {
            try { return JSON.parse(match[0]); } catch (e2) { }
        }
        return null;
    }
}

async function classify(query, model) {
    const prompt = prompts.classifierPrompt.replace('{QUERY}', query);
    const response = await generateResponse(model, prompt);
    const json = safeParse(response);

    if (!json) return { IS_CS: "no", CONFIDENCE: 0 };
    return {
        IS_CS: String(json.IS_CS).toLowerCase() === 'yes',
        CATEGORY: json.CATEGORY,
        DIAGRAM_TYPE: json.DIAGRAM_TYPE,
        CONFIDENCE: Number(json.CONFIDENCE)
    };
}

async function plan(query, category, model) {
    const prompt = prompts.plannerPrompt.replace('{QUERY}', query).replace('{CATEGORY}', category);
    const response = await generateResponse(model, prompt);
    return safeParse(response) || {
        LAYOUT_STYLE: "horizontal_flow",
        OBJECTS: [],
        RELATIONSHIPS: [],
        WIDTH_HINT: 60
    }; // graceful fallback plan
}

async function generate(query, planObj, model) {
    const prompt = prompts.generatorPrompt
        .replace('{QUERY}', query)
        .replace('{PLAN_JSON}', JSON.stringify(planObj));

    const response = await generateResponse(model, prompt);
    let clean = response.trim();
    // Remove markdown fences
    clean = clean.replace(/^```(ascii|text)?/g, '').replace(/```$/g, '');
    return clean;
}

module.exports = { classify, plan, generate };
