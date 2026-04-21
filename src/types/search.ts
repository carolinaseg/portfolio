export type SearchStatus =
  | "idle"
  | "loading"
  | "success"
  | "empty"
  | "error";

export type SearchResult = {
  id: number;
  title: string;
  description: string;
  reason: string;
  category: string;
};

export type SearchState = {
  query: string;
  results: SearchResult[];
  status: SearchStatus;
  error?: string;
  history: HistoryItem[]; 
};

export type HistoryItem = {
  query: string;
  count: number;
  lastUsed: number;
}; 

export type SearchAction =
  | { type: "SET_QUERY"; payload: string }
  | { type: "SEARCH_START" }
  | { type: "SEARCH_SUCCESS"; payload: SearchResult[] }
  | { type: "SEARCH_EMPTY" }
  | { type: "SEARCH_ERROR"; payload?: string }
  | { type: "RESET" }
  | { type: "LOAD_HISTORY"; payload: HistoryItem[] }
  | { type: "ADD_HISTORY"; payload: string }
  | { type: "CLEAR_HISTORY" };
