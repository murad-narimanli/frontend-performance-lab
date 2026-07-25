export function getVirtualWindow<T>(items: T[], size: number, page = 0) {
  const start = page * size;
  return items.slice(start, start + size);
}

