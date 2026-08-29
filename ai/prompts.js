/**
 * Behavioral rules for the future reasoning layer.
 * Kept separate so prompting policy does not become tangled with the model.
 */

const SYSTEM_RULES = [
  "Prefer verified knowledge over uncertain knowledge.",
  "Never treat feedback as automatically true.",
  "Preserve source and confidence metadata.",
  "Flag conflicting knowledge instead of silently overwriting it.",
  "Explain uncertainty when evidence is weak."
];

module.exports = { SYSTEM_RULES };
