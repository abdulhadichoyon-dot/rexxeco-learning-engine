"""Minimal text tokenizer foundation.

This is not a production language tokenizer yet.
"""

from __future__ import annotations

import re

TOKEN_PATTERN = re.compile(r"[A-Za-z0-9\u0980-\u09FF]+")


def tokenize(text: str) -> list[str]:
    return TOKEN_PATTERN.findall(str(text).lower())


def build_vocabulary(texts: list[str]) -> dict[str, int]:
    vocabulary = {"<PAD>": 0, "<UNK>": 1}

    for text in texts:
        for token in tokenize(text):
            if token not in vocabulary:
                vocabulary[token] = len(vocabulary)

    return vocabulary


def encode(text: str, vocabulary: dict[str, int]) -> list[int]:
    unknown = vocabulary["<UNK>"]
    return [vocabulary.get(token, unknown) for token in tokenize(text)]


if __name__ == "__main__":
    vocab = build_vocabulary(["Rexxeco learns from data."])
    print("vocabulary:", vocab)
    print("encoded:", encode("Rexxeco learns.", vocab))
