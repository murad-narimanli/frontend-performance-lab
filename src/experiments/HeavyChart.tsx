export function HeavyChart() {
  const bars = Array.from({ length: 18 }, (_, index) => 24 + ((index * 17) % 86));

  return (
    <section className="mini-chart" aria-label="Dynamically imported chart">
      {bars.map((height, index) => (
        <span key={index} style={{ height }} />
      ))}
    </section>
  );
}

