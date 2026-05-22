export default function StatsCard({ title, value, subtitle }) {
  return (
    <article className="stat-card dashboard-stat">
      <h3>{title}</h3>
      <p className="dashboard-stat-value">{value}</p>
      {subtitle && <p className="dashboard-stat-sub">{subtitle}</p>}
    </article>
  )
}
