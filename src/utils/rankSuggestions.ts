import type { HistoryItem } from "../types/search";


export function rankSuggestions(
  history: HistoryItem[],
  input: string
) {
  const now = Date.now();

  return history
    .map((item) => {
      const textMatch = item.query
        .toLowerCase()
        .includes(input.toLowerCase())
        ? 1
        : 0;

      const recencyScore =
        1 / (1 + (now - item.lastUsed) / 10000000);

      const frequencyScore = item.count;

      const score =
        textMatch * 3 +
        recencyScore * 2 +
        frequencyScore;

      return { ...item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}