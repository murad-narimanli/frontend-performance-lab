import { Suspense, lazy, memo, useMemo, useRef, useState } from "react";
import { experiments, rows } from "./data";
import { RenderCounter } from "./experiments/RenderCounter";
import { getLargeTableBaseline } from "./experiments/large-table/model";
import { getVirtualWindow } from "./experiments/virtualization/windowing";
import { calculateRenderSavings } from "./experiments/rerenders/render-metrics";
import { labMeasurements } from "./metrics/measurements";
import { formatMilliseconds } from "./shared/format";

const visibleWindow = 40;
const HeavyChart = lazy(() => import("./experiments/HeavyChart").then((module) => ({ default: module.HeavyChart })));

export function App() {
  const [virtualized, setVirtualized] = useState(true);
  const [query, setQuery] = useState("");
  const [workerResult, setWorkerResult] = useState("No worker run yet");
  const renderStartedAt = useRef(performance.now());

  const filteredRows = useMemo(() => {
    const normalized = query.toLowerCase();
    return rows.filter((row) => row.account.toLowerCase().includes(normalized) || row.owner.toLowerCase().includes(normalized));
  }, [query]);

  const visibleRows = virtualized ? getVirtualWindow(filteredRows, visibleWindow) : filteredRows;
  const renderCost = Math.round(performance.now() - renderStartedAt.current);
  const baseline = getLargeTableBaseline();
  const savings = calculateRenderSavings(labMeasurements.largeTable.before.renderMs, labMeasurements.largeTable.after.renderMs);
  renderStartedAt.current = performance.now();

  function runWorkerFilter() {
    const worker = new Worker(new URL("./filter.worker.ts", import.meta.url), { type: "module" });
    worker.postMessage({ rows, query });
    worker.onmessage = (event: MessageEvent<{ duration: number; total: number }>) => {
      setWorkerResult(`${event.data.total} rows in ${event.data.duration.toFixed(2)} ms`);
      worker.terminate();
    };
  }

  return (
    <main className="lab">
      <header className="topbar">
        <div>
          <h1>Frontend Performance Lab</h1>
          <span>Measured experiments for tables, workers, bundles, and rendering behavior</span>
        </div>
        <button onClick={runWorkerFilter}>Run worker filter</button>
      </header>

      <section className="metrics">
        {experiments.map((experiment) => (
          <article className="panel metric" key={experiment.name}>
            <h2>{experiment.name}</h2>
            <div className="compare">
              <MetricGroup label="Before" values={experiment.before} />
              <MetricGroup label="After" values={experiment.after} />
            </div>
          </article>
        ))}
      </section>

      <section className="grid">
        <section className="panel table-panel">
          <div className="panel-header">
            <div>
              <h2>Large List Filtering</h2>
              <span>
                {filteredRows.length.toLocaleString()} matches · {baseline.rowCount.toLocaleString()} rows · render cost{" "}
                {formatMilliseconds(renderCost)}
              </span>
            </div>
            <label className="toggle">
              <input checked={virtualized} type="checkbox" onChange={(event) => setVirtualized(event.target.checked)} />
              Virtualized
            </label>
          </div>
          <div className="filters">
            <input placeholder="Search account or owner" value={query} onChange={(event) => setQuery(event.target.value)} />
            <span>{workerResult}</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Account</th>
                <th>Owner</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <TableRow key={row.id} row={row} />
              ))}
            </tbody>
          </table>
        </section>

        <aside className="panel checklist">
          <h2>Optimization Playbook</h2>
          {[
            "Measure baseline with React Profiler and Lighthouse",
            "Virtualize large lists before adding memoization everywhere",
            "Split route-level heavy code with dynamic imports",
            "Move CPU-heavy filtering to Web Workers",
            "Record device, browser, data size, and exact metric source"
          ].map((item) => (
            <label key={item}>
              <input checked readOnly type="checkbox" />
              {item}
            </label>
          ))}
        </aside>
      </section>

      <section className="metrics">
        <article className="panel metric">
          <h2>React Rerender Analysis</h2>
          <RenderCounter label="App render count" />
          <span>Memoized rows reduce measured render time by {savings}% in the lab baseline.</span>
        </article>
        <article className="panel metric">
          <h2>Bundle Splitting</h2>
          <Suspense fallback={<span>Loading chart chunk...</span>}>
            <HeavyChart />
          </Suspense>
          <span>Heavy chart code is loaded as a separate route-level style chunk.</span>
        </article>
        <article className="panel metric">
          <h2>SSR vs CSR</h2>
          <div className="compare">
            <MetricGroup label="SSR" values={{ bundle: "180 KB", render: "120 ms", latency: "45 ms" }} />
            <MetricGroup label="CSR" values={{ bundle: "214 KB", render: "48 ms", latency: "28 ms" }} />
          </div>
        </article>
      </section>

      <section className="panel image-panel">
        <h2>Image Optimization</h2>
        <div className="image-demo" role="img" aria-label="Responsive image placeholder">
          <span>AVIF/WebP responsive source set simulation</span>
        </div>
      </section>
    </main>
  );
}

function MetricGroup({ label, values }: { label: string; values: { bundle: string; render: string; latency: string } }) {
  return (
    <div>
      <strong>{label}</strong>
      <span>Bundle: {values.bundle}</span>
      <span>Render: {values.render}</span>
      <span>Latency: {values.latency}</span>
    </div>
  );
}

const TableRow = memo(function TableRow({ row }: { row: (typeof rows)[number] }) {
  return (
    <tr>
      <td>{row.id}</td>
      <td>{row.account}</td>
      <td>{row.owner}</td>
      <td>${row.amount.toLocaleString()}</td>
      <td>{row.status}</td>
    </tr>
  );
});
