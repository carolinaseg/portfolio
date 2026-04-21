import { useEffect, useReducer } from "react";
import { searchReducer, initialState } from "./searchReducer";
import { searchApi } from "../service/searchService";
import { rankSuggestions } from "../utils/rankSuggestions";


const STORAGE_KEY = "search_history";

export function useSearch() {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  // 🔹 cargar historial al iniciar
  useEffect(() => {
    console.log("effect running", state.query);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      dispatch({ type: "LOAD_HISTORY", payload: JSON.parse(stored) });
    }
  }, [ state.query]); // solo al montar o cambiar query (para demo)

  // 🔹 persistir historial
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
  }, [ ]);

  const setQuery = (q: string) => {
    dispatch({ type: "SET_QUERY", payload: q });

    if (q.trim() === "") {
      dispatch({ type: "RESET" });
    }
  };

  useEffect(() => {
    console.log("effect running2", state.query);
    if (!state.query) return;

    let cancelled = false;

    const run = async () => {
      console.log("entra al dispatch", state.query);
      dispatch({ type: "SEARCH_START" });

      try {
        const data = await searchApi(state.query);
console.log("API RESPONSE:", data);
console.log("isArray:", Array.isArray(data));
        if (cancelled) return;

        if (data.length === 0) {
          dispatch({ type: "SEARCH_EMPTY" });
        } else {
          console.log("dispatching success", data);
          dispatch({ type: "SEARCH_SUCCESS", payload: data });
        }

        // 🔹 guardar en historial SOLO si hay query válida
        dispatch({ type: "ADD_HISTORY", payload: state.query });

      } catch {
        if (!cancelled) {
          dispatch({ type: "SEARCH_ERROR", payload: "Search failed" });
        }
      }
    };

    const t = setTimeout(run, 300);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [state.query]);

  const clearHistory = () => {
    dispatch({ type: "CLEAR_HISTORY" });
  };

  const suggestions = rankSuggestions(state.history, state.query);

  return {
    ...state,
    setQuery,
    clearHistory,
    suggestions
  };
}