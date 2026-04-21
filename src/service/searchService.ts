import { SEARCH_RESULTS } from "../data/searchMock";
import type { SearchResult } from "../data/type";


export async function searchApi(query: string): Promise<SearchResult[]> {
  // simulación de latencia real
  await new Promise((r) => setTimeout(r, 400));

  return SEARCH_RESULTS.filter((r) =>
    r.title.toLowerCase().includes(query.toLowerCase())
  );
}