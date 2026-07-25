export function calculateRenderSavings(beforeMs: number, afterMs: number) {
  return Math.round(((beforeMs - afterMs) / beforeMs) * 100);
}

