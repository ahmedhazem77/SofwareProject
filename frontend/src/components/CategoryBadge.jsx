import { getCategoryColor } from '../utils/categoryColors'

export default function CategoryBadge({ category }) {
  if (!category) return null
  return (
    <span
      className="category-badge"
      style={{ backgroundColor: getCategoryColor(category) }}
    >
      {category}
    </span>
  )
}
