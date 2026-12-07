export default function Sparkline({ prices = [] }) {
  if (!prices || prices.length < 2) {
    return <span className="text-slate-400">N/A</span>;
  }

  const width = 120;
  const height = 40;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const points = prices.map((price, index) => {
    const x = (index / (prices.length - 1)) * width;
    const y = height - 2 - ((price - min) / range) * (height - 4);

    return `${x},${y}`;
  }).join(" ");

  const isPositive = prices[prices.length - 1] >= prices[0];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="7-day price trend"
      className="ml-auto"
    >
      <polyline
        points={points}
        fill="none"
        stroke={isPositive ? "#16a34a" : "#dc2626"}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}