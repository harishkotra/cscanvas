/**
 * Module 1: Input Normalizer
 * Standardizes user input for better classification.
 */
function normalizeInput(text) {
    if (!text || typeof text !== 'string') return '';

    let normalized = text.toLowerCase().trim();

    // Remove common filler words
    normalized = normalized.replace(/^(please )?show (me )?(an? )?/, '');
    normalized = normalized.replace(/^(please )?visualize /, '');
    normalized = normalized.replace(/^how (does )?/, '');
    normalized = normalized.replace(/ works\??$/, '');

    // Fix common typos/synonyms
    normalized = normalized.replace('binarytree', 'binary tree');
    normalized = normalized.replace('linkedlist', 'linked list');

    return normalized;
}

module.exports = { normalizeInput };
