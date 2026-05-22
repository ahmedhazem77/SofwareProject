export const CATEGORY_COLORS = {
  Frontend: "#16a34a",
  Backend: "#2563eb",
  "AI/ML": "#9333ea",
  DevOps: "#0d9488",
  "Data Engineering": "#ea580c",
  Other: "#6b7280",
};

const LABEL_ALIASES = {
  "frontend development": "Frontend",
  "frontend": "Frontend",
  "backend development": "Backend",
  backend: "Backend",
  "artificial intelligence": "AI/ML",
  "ai/ml": "AI/ML",
  ai: "AI/ML",
  devops: "DevOps",
  "data engineering": "Data Engineering",
  "mobile development": "Other",
  cybersecurity: "Other",
  "ui/ux design": "Other",
  other: "Other",
};

export function normalizeCategory(rawLabel) {
  if (!rawLabel || typeof rawLabel !== "string") {
    return "Other";
  }

  const trimmed = rawLabel.trim();
  const key = trimmed.toLowerCase();

  if (LABEL_ALIASES[key]) {
    return LABEL_ALIASES[key];
  }

  if (CATEGORY_COLORS[trimmed]) {
    return trimmed;
  }

  for (const [alias, canonical] of Object.entries(LABEL_ALIASES)) {
    if (key.includes(alias)) {
      return canonical;
    }
  }

  return "Other";
}

export function getCategoryColor(rawLabel) {
  const category = normalizeCategory(rawLabel);
  return CATEGORY_COLORS[category] ?? CATEGORY_COLORS.Other;
}
