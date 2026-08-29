const assert = require("assert");
const fs = require("fs");

const { evaluateKnowledge } = require("../core/evaluator");
const { retrieve, tokenize } = require("../core/retriever");

assert.equal(evaluateKnowledge("").accepted, false);
assert.ok(
  evaluateKnowledge(
    "JavaScript is a programming language used for web development."
  ).accepted
);

assert.deepEqual(tokenize("Hello, Rexxeco!"), ["hello", "rexxeco"]);

assert.ok(Array.isArray(retrieve("javascript")));
assert.ok(fs.existsSync("database/memories/memories.json"));

console.log("JavaScript engine tests passed.");
