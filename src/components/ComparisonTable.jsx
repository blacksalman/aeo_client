function engineLabel(key) {
  if (key === "openai") return "OpenAI";
  if (key === "gemini") return "Gemini";
  if (key === "claude") return "Claude";
  return key;
}

export default function ComparisonTable({ results }) {
  const entries = Object.entries(results || {});

  const allBrands = new Map();
  for (const [k, r] of entries) {
    if (!Array.isArray(r?.brands)) continue;
    r.brands.forEach((b) => {
      if (!allBrands.has(b)) allBrands.set(b, { brand: b, engines: new Set() });
      allBrands.get(b).engines.add(k);
    });
  }

  const rows = Array.from(allBrands.values())
    .map((x) => ({
      brand: x.brand,
      engines: Array.from(x.engines)
    }))
    .sort((a, b) => a.brand.localeCompare(b.brand))
    .slice(0, 25);

  return (
    <div className="rounded-2xl bg-slate-900/40 p-6 ring-1 ring-slate-800">
      <div className="text-sm text-slate-200">Competitors mentioned</div>
      <div className="mt-3 overflow-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="text-xs text-slate-400">
            <tr>
              <th className="py-2 pr-4">Brand</th>
              <th className="py-2">Engines</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {rows.length ? (
              rows.map((r) => (
                <tr key={r.brand} className="border-t border-slate-800/80">
                  <td className="py-2 pr-4">{r.brand}</td>
                  <td className="py-2 text-xs text-slate-300">
                    {r.engines.map(engineLabel).join(", ")}
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border-t border-slate-800/80">
                <td className="py-3 pr-4 text-slate-400" colSpan={2}>
                  —
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

