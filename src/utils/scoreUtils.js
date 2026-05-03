export function scoreColor(score) {
  if (score >= 70) return "text-emerald-400";
  if (score >= 40) return "text-amber-400";
  return "text-rose-400";
}

export function scoreLabel(score) {
  if (score >= 70) return "Good";
  if (score >= 40) return "Fair";
  return "Poor";
}

