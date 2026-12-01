// items = [{ label, value, color }]
// Renders a row of statistic cards, each with a muted label and a large colored value.
export default function StatCards({ items }) {
  return (
    <div className="stats">
      {items.map((s) => (
        <div className="card stat" key={s.label}>
          <div className="muted">{s.label}</div>
          <div className="value" style={{ color: s.color || 'inherit' }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
