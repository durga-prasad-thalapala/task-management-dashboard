
// Reusable statistics card component
function StatsCard({ title, count }) {
  return (
    <div className="stat-card">

      {/* Statistic title */}
      <h3>{title}</h3>

      {/* Dynamic task count */}
      <h2>{count}</h2>

    </div>
  )
}

export default StatsCard
