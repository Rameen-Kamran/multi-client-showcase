// Bottom metrics bar — agency-wide proof points, themed in dark navy.
export default function MetricsBar({ metrics }) {
  return (
    <footer className="metrics">
      <div className="metrics__inner">
        {metrics.map((m) => (
          <div className="metric" key={m.label}>
            <span className="metric__value">{m.value}</span>
            <span className="metric__label">{m.label}</span>
          </div>
        ))}
      </div>
    </footer>
  )
}
