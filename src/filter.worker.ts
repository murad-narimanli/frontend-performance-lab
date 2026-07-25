import type { Row } from "./data";

self.onmessage = (event: MessageEvent<{ rows: Row[]; query: string }>) => {
  const query = event.data.query.toLowerCase();
  const startedAt = performance.now();
  const result = event.data.rows.filter((row) => {
    return row.account.toLowerCase().includes(query) || row.owner.toLowerCase().includes(query);
  });

  self.postMessage({
    duration: performance.now() - startedAt,
    total: result.length
  });
};

