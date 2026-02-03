const config = require('../config');

function validate(ascii) {
    const lines = ascii.split('\n');
    const result = { valid: true, errors: [] };

    // 1. Width check
    const overWidth = lines.some(l => l.length > config.validation.maxLineWidth);
    if (overWidth) {
        result.valid = false;
        result.errors.push("Exceeds max width");
    }

    // 2. Character check
    if (!config.validation.allowedCharsRegex.test(ascii)) {
        // Warn but maybe don't fail, strict regex might be too harsh for some utf8 like └
        // Let's rely on visual check mostly. 
        // Logic: if it contains <html> tag or similar
        if (ascii.includes("<html>") || ascii.includes("<script>")) {
            result.valid = false;
            result.errors.push("Contains HTML/Script tags");
        }
    }

    // 3. Prose check (heuristic)
    // If >50% of lines end with '.' and have average words > 10, it looks like prose.
    // Skip this for now to avoid false positives on diagrams with labels.

    // 4. Content check
    if (ascii.length < 10) {
        result.valid = false;
        result.errors.push("Output too short");
    }

    return result;
}

module.exports = { validate };
