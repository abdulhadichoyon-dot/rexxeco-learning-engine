"""Rexxeco v0.2.0 tiny neural network.

This is intentionally framework-free so the learning mechanics stay visible.
It learns the OR logic gate with sigmoid activation and gradient descent.
"""

from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Iterable, Sequence


def sigmoid(value: float) -> float:
    value = max(-60.0, min(60.0, value))
    return 1.0 / (1.0 + math.exp(-value))


class Neuron:
    """Single-output neuron with sigmoid activation."""

    def __init__(
        self,
        input_size: int = 2,
        learning_rate: float = 0.5,
        weights: Sequence[float] | None = None,
        bias: float = 0.0,
    ) -> None:
        if input_size < 1:
            raise ValueError("input_size must be >= 1")

        self.weights = (
            list(weights) if weights is not None else [0.0] * input_size
        )

        if len(self.weights) != input_size:
            raise ValueError("weights length must match input_size")

        self.bias = float(bias)
        self.learning_rate = float(learning_rate)

    def linear(self, values: Sequence[float]) -> float:
        if len(values) != len(self.weights):
            raise ValueError("input length must match model input size")
        return sum(w * x for w, x in zip(self.weights, values)) + self.bias

    def predict(self, values: Sequence[float]) -> float:
        return sigmoid(self.linear(values))

    def train_step(self, values: Sequence[float], target: float) -> float:
        if not 0.0 <= target <= 1.0:
            raise ValueError("target must be between 0 and 1")

        prediction = self.predict(values)
        error = prediction - target
        gradient = error * prediction * (1.0 - prediction)

        for index, value in enumerate(values):
            self.weights[index] -= self.learning_rate * gradient * value

        self.bias -= self.learning_rate * gradient

        return self.binary_cross_entropy(prediction, target)

    @staticmethod
    def binary_cross_entropy(prediction: float, target: float) -> float:
        p = min(max(prediction, 1e-12), 1.0 - 1e-12)
        return -(target * math.log(p) + (1.0 - target) * math.log(1.0 - p))

    def train(
        self,
        dataset: Iterable[tuple[Sequence[float], float]],
        epochs: int = 2000,
    ) -> list[float]:
        history: list[float] = []

        dataset_list = list(dataset)
        if not dataset_list:
            raise ValueError("dataset cannot be empty")

        for _ in range(epochs):
            total_loss = 0.0

            for values, target in dataset_list:
                total_loss += self.train_step(values, target)

            history.append(total_loss / len(dataset_list))

        return history

    def to_dict(self) -> dict:
        return {
            "format": "rexxeco-neuron-v1",
            "input_size": len(self.weights),
            "weights": self.weights,
            "bias": self.bias,
            "learning_rate": self.learning_rate,
        }

    def save(self, path: str | Path) -> None:
        target = Path(path)
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(
            json.dumps(self.to_dict(), indent=2),
            encoding="utf-8",
        )

    @classmethod
    def load(cls, path: str | Path) -> "Neuron":
        data = json.loads(Path(path).read_text(encoding="utf-8"))

        if data.get("format") != "rexxeco-neuron-v1":
            raise ValueError("Unsupported model format")

        return cls(
            input_size=int(data["input_size"]),
            learning_rate=float(data["learning_rate"]),
            weights=data["weights"],
            bias=float(data["bias"]),
        )


OR_DATASET = [
    ([0.0, 0.0], 0.0),
    ([0.0, 1.0], 1.0),
    ([1.0, 0.0], 1.0),
    ([1.0, 1.0], 1.0),
]


def train_demo(output: str = "database/knowledge/tiny_model.json") -> Neuron:
    model = Neuron(input_size=2, learning_rate=0.5)
    history = model.train(OR_DATASET, epochs=2000)
    model.save(output)

    print(f"final_loss={history[-1]:.6f}")
    for values, target in OR_DATASET:
        print(
            f"input={values} target={target:.0f} "
            f"prediction={model.predict(values):.4f}"
        )
    print(f"saved={output}")

    return model


if __name__ == "__main__":
    train_demo()
