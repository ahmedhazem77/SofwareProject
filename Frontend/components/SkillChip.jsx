import '../styles/profile.css'

export default function SkillChip({ skill, onRemove }) {
  return (
    <span className="skill-chip">
      <span>{skill}</span>
      {onRemove && (
        <button
          type="button"
          className="skill-chip-remove"
          onClick={() => onRemove(skill)}
          aria-label={`Remove ${skill}`}
        >
          ×
        </button>
      )}
    </span>
  )
}
