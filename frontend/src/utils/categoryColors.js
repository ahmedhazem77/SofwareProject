const CATEGORY_COLORS = {
  Frontend: '#22c55e',
  Backend: '#3b82f6',
  'AI/ML': '#a855f7',
  DevOps: '#14b8a6',
  'Data Engineering': '#f97316',
  Other: '#6b7280',
}

export function getCategoryColor(category) {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS.Other
}
