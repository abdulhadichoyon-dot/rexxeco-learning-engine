# Rexxeco Learning Engine 🧠

## Version 0.2.0

Rexxeco is an educational learning-engine project designed to grow from a transparent tiny neural network into a larger self-learning system.

### Architecture

```text
rexxeco-learning-engine/
│
├── core/                         # JavaScript orchestration
│   ├── learner.js
│   ├── evaluator.js
│   ├── retriever.js
│   └── memory.js
│
├── ai/                           # Python AI/ML core
│   ├── model.py                  # trainable neuron
│   ├── trainer.py                # training entry point
│   ├── tokenizer.py              # text tokenization foundation
│   ├── dataset.py                # dataset helpers
│   └── prompts.js                # future reasoning rules
│
├── database/
│   ├── knowledge/
│   ├── memories/
│   └── feedback/
│
├── api/
│   └── server.js
│
├── config/
│   └── config.js
│
├── tests/
├── package.json
├── requirements.txt
└── README.md
```

### Design principle

JavaScript handles application orchestration, memory, retrieval, and HTTP APIs.

Python handles the actual machine-learning experiments and model state.

No external AI API is required by the current AI core.

### Current ML model

`ai/model.py` contains a single trainable neuron using:

- weighted sum
- bias
- sigmoid activation
- binary cross-entropy loss
- gradient descent
- model serialization

The model trains on the OR logic gate:

```text
0 OR 0 = 0
0 OR 1 = 1
1 OR 0 = 1
1 OR 1 = 1
```

This is deliberately tiny. It exists to make the mechanics understandable before scaling the architecture.

### Run

JavaScript tests:

```bash
npm test
```

Python model tests:

```bash
python tests/model_test.py
```

Train the tiny model:

```bash
python ai/model.py
```

Start the HTTP API:

```bash
npm start
```

Default port: `3000`

### API

Health:

```text
GET /health
```

Store knowledge:

```text
POST /learn
Content-Type: application/json

{
  "content": "JavaScript is a programming language.",
  "source": "lesson-1",
  "tags": ["programming"]
}
```

Search memory:

```text
GET /retrieve?q=javascript
```

List memory:

```text
GET /memory
```

### Roadmap

1. Better evaluation and confidence calibration
2. Structured knowledge records
3. Feedback and correction pipeline
4. Multi-neuron dense layers
5. Backpropagation through multiple layers
6. Better tokenizer and vocabulary
7. Dataset pipeline
8. Model checkpointing and versioning
9. Knowledge conflict detection
10. Controlled self-learning loop
11. Java integration layer
12. Larger language-model experiments

### Scope

v0.2.0 is an educational foundation, not a general-purpose conversational AI. The project intentionally grows from first principles so each stage can be tested and understood.
