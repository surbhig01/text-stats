// Simple statistics for a piece of text: words, sentences, reading time, top words.
const STOP = new Set("a an and are as at be but by for from has have i in is it of on or that the this to was were will with you".split(" "));

export function words(text) {
  return text.toLowerCase().match(/[a-z0-9]+(?:'[a-z]+)?/g) ?? [];
}

export function sentences(text) {
  return text.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim()).length;
}

export function readingTime(text, wpm = 200) {
  const n = words(text).length;
  return n === 0 ? 0 : Math.max(1, Math.round(n / wpm));
}

export function topWords(text, n = 5) {
  const counts = new Map();
  for (const w of words(text)) if (!STOP.has(w)) counts.set(w, (counts.get(w) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}

export function stats(text) {
  return {
    characters: text.length,
    words: words(text).length,
    sentences: sentences(text),
    readingMinutes: readingTime(text),
    topWords: topWords(text),
  };
}
