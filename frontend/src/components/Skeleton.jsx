export default function Skeleton({ rows = 3, className = '' }) {
  return (
    <div className={`skeleton-wrap ${className}`} aria-hidden="true">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton-line" />
      ))}
    </div>
  )
}
