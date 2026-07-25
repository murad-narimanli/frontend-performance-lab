import { useRef } from "react";

export function RenderCounter({ label }: { label: string }) {
  const renders = useRef(0);
  renders.current += 1;

  return (
    <article className="render-counter">
      <span>{label}</span>
      <strong>{renders.current}</strong>
    </article>
  );
}

