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
}
