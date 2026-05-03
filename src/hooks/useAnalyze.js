import { useMutation } from "@tanstack/react-query";

const apiBase = import.meta.env.VITE_API_URL;

async function analyze({ query, brand }) {
  const resp = await fetch(`${apiBase}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, brand: brand || undefined })
  });

  if (!resp.ok) {
    const text = await resp.text().catch(() => "");
    throw new Error(text || `Request failed (${resp.status})`);
  }

  return resp.json();
}

export function useAnalyze() {
  return useMutation({ mutationFn: analyze });
}

