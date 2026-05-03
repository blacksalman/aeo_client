import { scoreColor, scoreLabel } from "../utils/scoreUtils.js";

export default function ScoreCard({ score }) {
  const color = scoreColor(score);
  const label = scoreLabel(score);
  const pct = Math.max(0, Math.min(100, Number(score) || 0));

  return (
    <div className="flex h-[92px] flex-col justify-between rounded-2xl bg-slate-900/35 px-5 py-4 ring-1 ring-slate-800 backdrop-blur">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-wide text-slate-400">AEO Score</div>
        <div className={`text-sm font-medium ${color}`}>{label}</div>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className={`text-4xl font-semibold tracking-tight ${color}`}>{pct}</div>
        <div className="w-full max-w-[220px]">
          <div className="h-2 w-full rounded-full bg-slate-800">
            <div
              className="h-2 rounded-full bg-indigo-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-1 text-[11px] text-slate-400">Higher = more visibility</div>
        </div>
      </div>
    </div>
  );
}
