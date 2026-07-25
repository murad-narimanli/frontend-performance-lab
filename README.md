# Frontend Performance Lab

Experiment repository for measuring and explaining frontend performance improvements.

## Goal

Demonstrate practical performance engineering with measurable before/after results instead of vague optimization claims.

## Experiments

- 10,000-row table optimization
- Virtualization before/after
- React rerender analysis
- Image optimization
- Bundle splitting
- Dynamic imports
- Memoization comparison
- Web Worker usage
- Large-list filtering
- SSR vs CSR comparison

## Measurement Template

```text
Before
Initial bundle: 312 KB
Render time: 420 ms
Interaction latency: 180 ms

After
Initial bundle: 214 KB
Render time: 48 ms
Interaction latency: 28 ms
```

## Tech Stack

- React
- TypeScript
- Vite
- Web Workers
- Playwright
- Lighthouse CI

## Implemented Structure

```text
src/
  experiments/
    large-table/
    virtualization/
    rerenders/
    web-worker-filtering/
  metrics/
  shared/
docs/
  results/
```
