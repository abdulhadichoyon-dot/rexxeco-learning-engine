const { readJsonFile } = require("../config/config");

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .match(/[a-z0-9\u0980-\u09ff]+/g) || [];
}

function relevance(query, content) {
  const queryTokens = new Set(tokenize(query));
  const contentTokens = tokenize(content);

  if (!queryTokens.size || !contentTokens.length) return 0;

  const uniqueContent = new Set(contentTokens);
  let hits = 0;

  for (const token of queryTokens) {
    if (uniqueContent.has(token)) hits += 1;
  }

  return hits / queryTokens.size;
}

function retrieve(query, limit = 5) {
  const safeLimit = Math.max(1, Math.min(Number(limit) || 5, 50));
  const memories = readJsonFile("database/memories/memories.json", []);

  return memories
    .map((item) => ({
      ...item,
      relevance: Number(relevance(query, item.content).toFixed(3))
    }))
    .filter((item) => item.relevance > 0)
    .sort((a, b) =>
      (b.relevance - a.relevance) ||
      (b.confidence - a.confidence) ||
      String(b.createdAt).localeCompare(String(a.createdAt))
    )
    .slice(0, safeLimit);
}

module.exports = { retrieve, tokenize };
