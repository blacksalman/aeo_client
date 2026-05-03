import { useMemo, useState } from "react";

const samples = [
  "best magnesium supplement for seniors",
  "best collagen supplement for joints",
  "best probiotic for women over 40"
];

export default function QueryInput({ onSubmit, isLoading }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");

  const canSubmit = useMemo(() => query.trim().length > 0 && !isLoading, [query, isLoading]);

  return (
    <div className="w-full max-w-2xl">
      <div className="rounded-2xl bg-slate-900/40 p-6 ring-1 ring-slate-800">
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-200">Product query</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='e.g., "best magnesium supplement for seniors"'
              className="mt-2 w-full rounded-xl bg-slate-950/40 px-4 py-3 text-slate-50 ring-1 ring-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-200">Brand to track (optional)</label>
            <input
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder='e.g., "Nature Made"'
              className="mt-2 w-full rounded-xl bg-slate-950/40 px-4 py-3 text-slate-50 ring-1 ring-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="button"
            disabled={!canSubmit}
            onClick={() => onSubmit({ query: query.trim(), brand: brand.trim() })}
            className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Analyze Now
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {samples.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setQuery(s)}
            className="rounded-full bg-slate-900/40 px-3 py-1.5 text-xs text-slate-200 ring-1 ring-slate-800 hover:bg-slate-900/60"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

