import { normalizeCategory, getCategoryColor } from "../utils/categoryColors";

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
