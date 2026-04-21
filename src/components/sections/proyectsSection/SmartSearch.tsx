

import { useNavigation } from "../../../hooks/useNavigate";
import { useSearch } from "../../../hooks/useSearch";
import Button from "../../ui/Button";



const SmartSearch = () => {
  const { query, setQuery, suggestions, results, status } = useSearch();
  const { goTo } = useNavigation();

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">

      {/* INPUT */}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
      />

      {/* 🔹 SUGERENCIAS (AUTOCOMPLETE) */}
      {query && suggestions.length > 0 && (
        <div className="mt-2 bg-white/5 border border-white/10 rounded-xl p-2">

          {suggestions.map((s) => (
            <button
              key={s.query}
              onClick={() => setQuery(s.query)}
              className="block w-full text-left px-3 py-2 hover:bg-white/10 rounded-md"
            >
              {s.query}
            </button>
          ))}

        </div>
      )}

      {/* 🔹 ESTADOS */}
      {status === "loading" && <p className="mt-4">Searching...</p>}
      {status === "empty" && <p className="mt-4">No results</p>}

      {/* 🔹 RESULTADOS */}
      {status === "success" && (
        <div className="mt-6 space-y-4">
          {results.map((r) => (
            <div key={r.id} className="p-4 bg-white/5 rounded-xl">
              <h3 className="text-pink">{r.title}</h3>
              <p className="text-white/60">{r.description}</p>
            </div>
          ))}
        </div>
      )}
    <div className="mt-8 flex gap-4">
      <Button 
        onClick={() => goTo("/")}
        aria-label="Go back"
        className="p-2 text-white/60 hover:text-pink transition"
        variant="primary"
      >
        Back to Home
      </Button>
    </div>
    </div>
  );
}
export default SmartSearch;