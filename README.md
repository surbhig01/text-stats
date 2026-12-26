# text-stats

Word count, sentence count, reading time and most-used words for any text. No dependencies, just Node.

```bash
node cli.js essay.txt
# or
echo "The cat sat. The cat ran!" | node cli.js
```

```json
{
  "characters": 26,
  "words": 6,
  "sentences": 2,
  "readingMinutes": 1,
  "topWords": [["cat", 2], ["ran", 1], ["sat", 1]]
}
```

## Tests

```bash
npm test
```

Uses Node's built-in test runner (`node:test`), so there's nothing to install.
