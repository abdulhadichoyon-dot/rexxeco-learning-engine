import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from ai.model import Neuron, OR_DATASET


def test_or_learning():
    model = Neuron(input_size=2, learning_rate=0.5)
    history = model.train(OR_DATASET, epochs=2000)

    assert history[-1] < history[0]
    assert model.predict([0.0, 0.0]) < 0.5
    assert model.predict([0.0, 1.0]) > 0.5
    assert model.predict([1.0, 0.0]) > 0.5
    assert model.predict([1.0, 1.0]) > 0.5


def main():
    test_or_learning()
    print("Python model tests passed.")


if __name__ == "__main__":
    main()
