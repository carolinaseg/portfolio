import type { HistoryItem, SearchAction, SearchState } from "../types/search";

export const initialState: SearchState = {
  query: "",
  results: [],
  status: "idle",
  error: undefined,
  history: [],
};

const searchReducer = (state: SearchState, action: SearchAction): SearchState => {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };

    case "SEARCH_START":
      return { ...state, status: "loading", error: undefined };

    case "SEARCH_SUCCESS":
      return { ...state, results: action.payload, status: "success" };

    case "SEARCH_EMPTY":
      return { ...state, results: [], status: "empty" };

    case "SEARCH_ERROR":
      return { ...state, status: "error", error: action.payload };

    case "RESET":
      return initialState;

    case "LOAD_HISTORY":
      return { ...state, history: action.payload };

    case "ADD_HISTORY": {
      const now = Date.now();

      const existing = state.history.find(
        (h) => h.query === action.payload
      );

      let updated: HistoryItem[];

      if (existing) {
        updated = state.history.map((h) =>
          h.query === action.payload
            ? {
                ...h,
                count: h.count + 1,
                lastUsed: now,
              }
            : h
        );
      } else {
        updated = [
          { query: action.payload, count: 1, lastUsed: now },
          ...state.history,
        ];
      }

      return {
        ...state,
        history: updated,
      };
    }

    case "CLEAR_HISTORY":
      return { ...state, history: [] };

    default:
      return state;
  }
}

export { searchReducer };