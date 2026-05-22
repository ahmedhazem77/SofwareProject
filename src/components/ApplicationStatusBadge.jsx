const ApplicationStatusBadge = ({ status }) => {
  const styles = {
    pending: {
      backgroundColor: "#FEF3C7",
      color: "#92400E",
    },
    shortlisted: {
      backgroundColor: "#D1FAE5",
      color: "#065F46",
    },
    rejected: {
      backgroundColor: "#FEE2E2",
      color: "#991B1B",
    },
  };

  const style = styles[status] || styles.pending;

  return (
    <span
      style={{
        ...style,
        padding: "4px 12px",
        borderRadius: "999px",
        fontSize: "13px",
        fontWeight: "600",
        display: "inline-block",
      }}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default ApplicationStatusBadge;