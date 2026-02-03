const classifierPrompt = `
You are a Computer Science Topic Classifier.
Analyze the query: "{QUERY}"

Output JSON ONLY:
{
  "IS_CS": "yes" | "no",
  "CATEGORY": "data_structure" | "algorithm" | "system" | "theory" | "none",
  "DIAGRAM_TYPE": "tree" | "graph" | "flow" | "table" | "stack" | "queue" | "timeline" | "none",
  "CONFIDENCE": number 0-1
}

Reject if not strictly Computer Science.
`;

const plannerPrompt = `
You are a Diagram Planner.
Query: "{QUERY}"
Category: "{CATEGORY}"

Plan an ASCII diagram.
Output JSON ONLY:
{
  "OBJECTS": ["list", "of", "key", "elements"],
  "RELATIONSHIPS": ["A connects to B", "C is inside D"],
  "LAYOUT_STYLE": "vertical_tree" | "horizontal_flow" | "boxed_stack" | "grid",
  "SYMBOL_SET": "standard" | "arrows" | "boxes",
  "WIDTH_HINT": number (max 80),
  "HEIGHT_HINT": number (max 20),
  "STEPWISE": "yes" | "no"
}
`;

const generatorPrompt = `
You are an ASCII Diagram Renderer.
Generate a strictly aligned ASCII visualization.

Query: "{QUERY}"
Plan: {PLAN_JSON}

Constraints:
1. use monospaced font alignment.
2. NO MARKDOWN fences.
3. NO PROSE.
4. Max width 80 chars.
5. Use basic symbols: | - + / \\ [ ] ( ) > <

Style Examples:

[Tree]
    A
   / \\
  B   C

[Stack]
+---+
| A |
+---+
| B |
+---+

[Linked List]
[A] -> [B] -> NULL

GENERATE NOW. ASCII ONLY.
`;

module.exports = {
    classifierPrompt,
    plannerPrompt,
    generatorPrompt
};
