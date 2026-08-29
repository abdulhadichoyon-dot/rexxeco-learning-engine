# Architecture Notes

## Layers

### JavaScript orchestration
The `core/` and `api/` folders manage product-level behavior:

- accepting knowledge
- validating input
- storing memories
- retrieving relevant memories
- exposing HTTP endpoints

### Python AI core
The `ai/` folder contains the machine-learning foundation:

- model
- training
- tokenizer
- dataset utilities

The Python code does not call an external AI provider.

## Data flow

```text
New knowledge
    ↓
JS learner
    ↓
JS evaluator
    ↓
JS memory store
    ↓
Future Python evaluator/model
    ↓
Training dataset
    ↓
Model checkpoint
    ↓
Future inference service
```

## Why this split?

Python has a strong ecosystem for numerical computing and ML experimentation. JavaScript is useful for the web-facing application layer. Keeping the boundary explicit lets either side evolve without becoming a tangled codebase.
