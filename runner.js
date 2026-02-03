const config = require('./config');
const normalizer = require('./agents/normalizer');
const agents = require('./agents/index');
const validator = require('./validators/index');

async function runPipeline(rawQuery, modelOverride = null) {
    const model = modelOverride || config.ollama.defaultModel;
    console.log(`[Runner] Starting pipeline for: "${rawQuery}" with model: ${model}`);

    // 1. Normalize
    const query = normalizer.normalizeInput(rawQuery);
    console.log(`[Runner] Normalized: "${query}"`);

    // 2. Classify
    console.log(`[Runner] Classifying...`);
    const classification = await agents.classify(query, model);

    if (!classification.IS_CS || classification.CONFIDENCE < 0.6) {
        console.log(`[Runner] Rejected: Not CS (confidence ${classification.CONFIDENCE})`);
        return {
            status: 'rejected',
            message: "I can only visualize Computer Science concepts.",
            details: classification
        };
    }

    console.log(`[Runner] Accepted: ${classification.CATEGORY} / ${classification.DIAGRAM_TYPE}`);

    // 3. Plan
    console.log(`[Runner] Planning...`);
    const plan = await agents.plan(query, classification.CATEGORY, model);
    console.log(`[Runner] Plan:`, JSON.stringify(plan));

    // 4. Generate & Validate Loop
    let attempts = 0;
    const maxRetries = 2;
    let lastAscii = '';

    while (attempts <= maxRetries) {
        console.log(`[Runner] Generating (Attempt ${attempts + 1})...`);
        lastAscii = await agents.generate(query, plan, model);

        // 5. Validate
        const check = validator.validate(lastAscii);
        if (check.valid) {
            console.log(`[Runner] Validation Passed.`);
            return {
                status: 'success',
                ascii: lastAscii,
                plan: plan,
                classification: classification
            };
        }

        console.warn(`[Runner] Validation Failed: ${check.errors.join(', ')}`);
        attempts++;
        // In a more advanced version, we would feed errors back to generator here
    }

    return {
        status: 'error',
        message: "Failed to generate valid ASCII after retries.",
        ascii: lastAscii // Return what we have anyway for debugging
    };
}

// CLI Test
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length > 0) {
        if (args[0] === '--test') {
            console.log("Running self-test...");
            runPipeline("binary tree").then(res => console.log(JSON.stringify(res, null, 2)));
        } else {
            runPipeline(args.join(' ')).then(console.log).catch(console.error);
        }
    }
}

module.exports = { runPipeline };
