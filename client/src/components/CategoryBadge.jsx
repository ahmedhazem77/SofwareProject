import { normalizeCategory, getCategoryColor } from "../utils/categoryColors";

/**
 * @param {{ category?: string }} props
 */
export default function CategoryBadge({ category }) {
  const label = normalizeCategory(category);

  return (
    <span
      className="category-badge"
      style={{ backgroundColor: getCategoryColor(category) }}
    >
      {label}
    </span>
  );
export const CATEGORY_COLORS = {
  Frontend: { bg: '#dcfce7', color: '#166534' },
  Backend: { bg: '#dbeafe', color: '#1e40af' },
  'AI/ML': { bg: '#f3e8ff', color: '#7e22ce' },
  DevOps: { bg: '#ccfbf1', color: '#0f766e' },
  'Data Engineering': { bg: '#ffedd5', color: '#c2410c' },
  Other: { bg: '#f3f4f6', color: '#4b5563' },
}

export default function CategoryBadge({ category }) {
  const style = CATEGORY_COLORS[category] ?? CATEGORY_COLORS['Other']

  return (
    <span
      style={{
        backgroundColor: style.bg,
        color: style.color,
        padding: '2px 10px',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        display: 'inline-block',
        whiteSpace: 'nowrap',
      }}
    >
      {category || 'Other'}
    </span>
  )
}
