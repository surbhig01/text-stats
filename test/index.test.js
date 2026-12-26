import { test } from "node:test";
import assert from "node:assert/strict";
import { words, sentences, readingTime, topWords, stats } from "../index.js";

test("words handles punctuation and apostrophes", () => {
  assert.deepEqual(words("Hello, world! It's 2026."), ["hello", "world", "it's", "2026"]);
});

test("empty text", () => {
  assert.deepEqual(stats(""), { characters: 0, words: 0, sentences: 0, readingMinutes: 0, topWords: [] });
});

test("sentences counts ., ! and ?", () => {
  assert.equal(sentences("One. Two! Three? Four"), 4);
});

test("decimal numbers are not sentence breaks", () => {
  assert.equal(sentences("Pi is 3.14 today."), 1);
});

test("reading time rounds and is at least 1 minute", () => {
  assert.equal(readingTime("short text"), 1);
  assert.equal(readingTime("word ".repeat(500)), 3);
});

test("top words skip stop words and break ties alphabetically", () => {
  assert.deepEqual(topWords("the cat and the dog and the cat bird dog", 2), [["cat", 2], ["dog", 2]]);
});
