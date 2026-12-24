const STATUS_CLASS_MAP = {
  Pending: "badge-pending",
  "In Progress": "badge-progress",
  Resolved: "badge-resolved"
};

function StatusBadge({ status }) {
  const badgeClass = STATUS_CLASS_MAP[status] || "badge-pending";

  return (
    <span className={`status-badge ${badgeClass}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export default StatusBadge;
