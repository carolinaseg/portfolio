import { useState, useEffect } from "react";

type Result = {
  id: number;
  title: string;
  description: string;
  reason: string;
};

const MOCK_RESULTS: Result[] = [
  {
    id: 1,
    title: "Accesibilidad en formularios",
    description: "Guía para mejorar inputs y labels.",
    reason: "Coincide con 'accesibilidad'",
  },
  {
    id: 2,
    title: "ARIA roles explained",
    description: "Cómo usar roles correctamente.",
    reason: "Relacionado con accesibilidad web",
  },
];

const SmartSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!query) {
        setResults([]);
        return;
      }

      const filtered = MOCK_RESULTS.filter((r) =>
        r.title.toLowerCase().includes(query.toLowerCase())
      );

      setResults(filtered);
    }, 300); // debounce

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      {/* INPUT */}
      <input
        type="text"
        placeholder="Search topics, tools, guides..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="
          w-full
          p-4
          rounded-xl
          bg-white/5
          border border-white/10
          focus:outline-none
          focus:border-pink
        "
      />

      {/* RESULTS */}
      <div className="mt-6 space-y-4">
        {results.length > 0 ? (
          results.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <h3 className="text-pink font-semibold">{r.title}</h3>
              <p className="text-white/60">{r.description}</p>
              <span className="text-xs text-white/40">
                {r.reason}
              </span>
            </div>
          ))
        ) : query ? (
          <p className="text-white/40">No results found</p>
        ) : null}
      </div>

    </div>
  );
}

export default SmartSearch;