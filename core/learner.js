const { evaluateKnowledge } = require("./evaluator");
const { remember } = require("./memory");

/**
 * Accept new knowledge only after basic evaluation.
 * The JavaScript layer orchestrates learning; Python owns ML.
 */
function learn(input, metadata = {}) {
  const evaluation = evaluateKnowledge(input);

  if (!evaluation.accepted) {
    return { learned: false, evaluation, memory: null };
  }

  const memory = remember({
    content: String(input).trim(),
    source: metadata.source || "unknown",
    confidence: evaluation.confidence,
    tags: Array.isArray(metadata.tags) ? metadata.tags : []
  });

  return { learned: true, evaluation, memory };
}

module.exports = { learn };
