import { useLocation, useNavigate } from "react-router-dom";
import BrandBadge from "../components/BrandBadge.jsx";
import ScoreCard from "../components/ScoreCard.jsx";
import ResultCard from "../components/ResultCard.jsx";
import ComparisonTable from "../components/ComparisonTable.jsx";

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const data = location.state?.data;

  if (!data) {
    return (
      <div className="min-h-screen px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-slate-900/40 p-6 ring-1 ring-slate-800">
          <div className="text-slate-200">No results yet.</div>
          <button
            type="button"
            onClick={() => navigate("/", { replace: true })}
            className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            Go back
          </button>
        </div>
      </div>
    );
  }

  const results = data.results || {};

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wide text-slate-400">Query</div>
            <div className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{data.query}</div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <BrandBadge value={data.brand} />
              <div className="text-xs text-slate-400">
                Engines:{" "}
                <span className="text-slate-200">
                  {["openai", "gemini", "claude"]
                    .filter((k) => results?.[k] && !results[k].disabled)
                    .map((k) => (k === "openai" ? "OpenAI" : k === "gemini" ? "Gemini" : "Claude"))
                    .join(", ") || "—"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-stretch lg:w-auto lg:flex-col">
            <ScoreCard score={Number(data.score || 0)} />
            <button
              type="button"
              onClick={() => navigate("/", { replace: true })}
              className="h-[92px] rounded-2xl bg-slate-900/35 px-5 text-sm font-medium text-slate-200 ring-1 ring-slate-800 backdrop-blur hover:bg-slate-900/55"
            >
              Analyze another query
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <ResultCard title="OpenAI" result={results.openai} />
            <ResultCard title="Gemini" result={results.gemini} />
            <ResultCard title="Claude" result={results.claude} />
          </div>

          <ComparisonTable results={results} />
        </div>
      </div>
    </div>
  );
}
