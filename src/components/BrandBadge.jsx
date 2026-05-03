export default function BrandBadge({ value }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center rounded-full bg-slate-800/60 px-3 py-1 text-xs text-slate-200 ring-1 ring-slate-700">
      Tracking: <span className="ml-1 font-medium text-slate-50">{value}</span>
    </span>
  );
}

