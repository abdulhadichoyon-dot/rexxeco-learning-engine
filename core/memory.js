const crypto = require("crypto");
const { readJsonFile, writeJsonFile } = require("../config/config");

const MEMORY_FILE = "database/memories/memories.json";

function remember(data) {
  const memories = readJsonFile(MEMORY_FILE, []);

  const memory = {
    id: crypto.randomUUID(),
    content: data.content,
    source: data.source || "unknown",
    confidence: Number(data.confidence || 0),
    tags: Array.isArray(data.tags) ? data.tags : [],
    createdAt: new Date().toISOString()
  };

  memories.push(memory);
  writeJsonFile(MEMORY_FILE, memories);
  return memory;
}

function listMemories() {
  return readJsonFile(MEMORY_FILE, []);
}

module.exports = { remember, listMemories };
