/**
 * Conservative starter evaluator.
 * Later this can be replaced by a trained Python evaluator.
 */
function evaluateKnowledge(content) {
  const text = String(content || "").trim();

  if (!text) {
    return { accepted: false, confidence: 0, reason: "Empty knowledge." };
  }

  if (text.length < 12) {
    return { accepted: false, confidence: 0.1, reason: "Knowledge is too short." };
  }

  const lengthScore = Math.min(text.length / 240, 1);
  const punctuationBonus = /[.!?]$/.test(text) ? 0.05 : 0;
  const confidence = Number(
    Math.min(0.92, 0.35 + lengthScore * 0.5 + punctuationBonus).toFixed(3)
  );

  return {
    accepted: confidence >= 0.5,
    confidence,
    reason: confidence >= 0.5
      ? "Passed conservative validation."
      : "Insufficient confidence."
  };
}

module.exports = { evaluateKnowledge };
