import { useEffect, useState } from "react";

// One count per page load (refreshes included). Shared at module level so
// React StrictMode's double-run of effects doesn't count the visit twice.
let visitRequest: Promise<number> | null = null;

function recordVisit(): Promise<number> {
  visitRequest ??= fetch("/api/visitors", {
    method: "POST",
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
    .then(async (res) => {
      if (!res.ok) throw new Error("Visitor API unavailable");
      const data = (await res.json()) as { total?: unknown };
      if (typeof data.total !== "number") throw new Error("Invalid visitor payload");
      return data.total;
    })
    .catch((err) => {
      visitRequest = null;
      throw err;
    });
  return visitRequest;
}

export function useVisitorCount() {
  const [total, setTotal] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    recordVisit()
      .then((count) => {
        if (cancelled) return;
        setTotal(count);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { total, status };
}
