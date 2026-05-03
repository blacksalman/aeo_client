import { useMemo, useState } from "react";

function statusPill(result) {
  if (result?.disabled) return { text: "Disabled", cls: "bg-slate-700 text-slate-100" };
  if (result?.error) return { text: "Error", cls: "bg-rose-600 text-white" };
  if (result?.mentioned === true) return { text: "Mentioned", cls: "bg-emerald-600 text-white" };
  if (result?.mentioned === false) return { text: "Not mentioned", cls: "bg-rose-600 text-white" };
  return { text: "No brand", cls: "bg-slate-700 text-slate-100" };
}

export default function ResultCard({ title, result }) {
  const pill = useMemo(() => statusPill(result), [result]);
  const [expanded, setExpanded] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);

  const brands = Array.isArray(result?.brands) ? result.brands.slice(0, 5) : [];
  const allBrands = Array.isArray(result?.brands) ? result.brands : [];
  const rank = typeof result?.rank === "number" ? result.rank : null;
  const rankAccent =
    rank === 1 ? "text-amber-300" : rank === 2 ? "text-indigo-200" : "text-slate-50";

  return (
    <div className="rounded-2xl bg-slate-900/35 p-5 ring-1 ring-slate-800 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-slate-200">{title}</div>
          <div className="mt-1 text-xs text-slate-400">{result?.engine || ""}</div>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-xs ${pill.cls}`}>{pill.text}</span>
      </div>

      <div className="mt-5 rounded-xl bg-slate-950/25 p-4 ring-1 ring-slate-800">
        <div className="flex items-center justify-between">
          <div className="text-xs text-slate-400">Rank</div>
          <div className="text-xs text-slate-400">Top 5 brands</div>
        </div>

        <div className="mt-2 grid grid-cols-12 gap-4">
          <div className="col-span-4">
            <div className={`text-3xl font-semibold tracking-tight ${rankAccent}`}>
              {rank ? `#${rank}` : "—"}
            </div>
            <div className="mt-1 text-[11px] text-slate-400">
              {rank ? (rank <= 5 ? "Top 5" : "In list") : "Not ranked"}
            </div>
          </div>
          <div className="col-span-8">
            {brands.length ? (
              <ol className="space-y-1 text-sm text-slate-200">
                {(showAllBrands ? allBrands : brands).map((b, idx) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-[1px] inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-900/60 text-[11px] text-slate-300 ring-1 ring-slate-700">
                      {idx + 1}
                    </span>
                    <span className="truncate" title={b}>
                      {b}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="text-sm text-slate-400">—</div>
            )}

            {allBrands.length > brands.length ? (
              <button
                type="button"
                onClick={() => setShowAllBrands((v) => !v)}
                className="mt-2 text-[11px] text-indigo-300 hover:text-indigo-200"
              >
                {showAllBrands ? "Show fewer" : `Show all brands (${allBrands.length})`}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {result?.error ? (
        <div className="mt-4 rounded-xl bg-rose-950/40 p-3 text-xs text-rose-100 ring-1 ring-rose-900">
          {result?.message || "Request failed"}
        </div>
      ) : null}

      {result?.response ? (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-xs text-indigo-300 hover:text-indigo-200"
          >
            {expanded ? "Hide response" : "View response"}
          </button>
          {expanded ? (
            <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-950/30 p-3 text-xs text-slate-200 ring-1 ring-slate-800">
              {result.response}
            </pre>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
