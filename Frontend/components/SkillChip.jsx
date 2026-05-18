import "../styles/profile.css";

const SkillChip = ({ skill, onRemove }) => {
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
  );
};

export default SkillChip;