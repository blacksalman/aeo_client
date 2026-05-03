import { LoaderCircle } from "lucide-react";

export default function LoadingSpinner() {
  return (
    <div className="inline-flex items-center gap-2 text-slate-200">
      <LoaderCircle className="h-5 w-5 animate-spin" />
      <span className="text-sm">Analyzing…</span>
    </div>
  );
}

