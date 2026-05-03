import { useNavigate } from "react-router-dom";
import QueryInput from "../components/QueryInput.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import { useAnalyze } from "../hooks/useAnalyze.js";

export default function Home() {
  const navigate = useNavigate();
  const analyze = useAnalyze();

  const onSubmit = async ({ query, brand }) => {
    const payload = { query, brand };
    const data = await analyze.mutateAsync(payload);
    navigate("/results", { state: { payload, data } });
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full bg-slate-900/40 px-3 py-1 text-xs text-slate-200 ring-1 ring-slate-800">
            Answer Engine Optimization (AEO)
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight">
            How does AI talk about your brand?
          </h1>
          <p className="mt-3 text-slate-300">
            Paste a product query and see whether OpenAI and Gemini recommend your brand, where it ranks, and who wins
            instead.
          </p>
        </div>

        <div className="mt-10 flex justify-center">
          <QueryInput onSubmit={onSubmit} isLoading={analyze.isPending} />
        </div>

        <div className="mt-6 flex justify-center">
          {analyze.isPending ? <LoadingSpinner /> : null}
          {analyze.isError ? (
            <div className="rounded-xl bg-rose-950/40 px-4 py-3 text-sm text-rose-100 ring-1 ring-rose-900">
              {analyze.error?.message || "Request failed"}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

