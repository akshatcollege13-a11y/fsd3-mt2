import { Link } from "react-router-dom";
import { Eye, Trash2, Inbox } from "lucide-react";
import { STATUSES } from "../services/complaint.service";
import StatusBadge from "./StatusBadge";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

function ComplaintList({
  complaints,
  onStatusChange,
  onRequestDelete,
  updatingId,
  compact = false
}) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <Inbox size={28} />
        </div>
        <h3 className="empty-title">No complaints found</h3>
        <p className="empty-text">
          {compact
            ? "Once students submit facility issues, recent entries will appear here."
            : "Try adjusting your search or filter criteria, or submit a new complaint."}
        </p>
        <Link to="/submit" className="btn btn-primary btn-sm">
          Submit Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Roll No.</th>
            <th>Student</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            {!compact && <th>Update Status</th>}
            <th>Created Date</th>
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>
                <span className="roll-pill">{complaint.rollNumber}</span>
              </td>
              <td>
                <div className="student-cell">
                  <span className="student-name">{complaint.studentName}</span>
                  {!compact && (
                    <span className="student-email">{complaint.email}</span>
                  )}
                </div>
              </td>
              <td>
                <span className="category-chip">{complaint.category}</span>
              </td>
              <td className="location-cell">{complaint.location}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              {!compact && (
                <td>
                  <select
                    className="inline-select"
                    aria-label={`Update status for ${complaint.rollNumber}`}
                    value={complaint.status}
                    disabled={updatingId === complaint._id}
                    onChange={(event) =>
                      onStatusChange(complaint._id, event.target.value)
                    }
                  >
                    {STATUSES.map((statusOption) => (
                      <option key={statusOption} value={statusOption}>
                        {statusOption}
                      </option>
                    ))}
                  </select>
                </td>
              )}
              <td className="date-cell">{formatDate(complaint.createdAt)}</td>
              <td>
                <div className="action-group">
                  <Link
                    to={`/complaints/${complaint._id}`}
                    className="btn-icon btn-icon-blue"
                    title="View Complaint Details"
                    aria-label={`View details for ${complaint.rollNumber}`}
                  >
                    <Eye size={16} />
                  </Link>
                  {!compact && (
                    <button
                      type="button"
                      className="btn-icon btn-icon-red"
                      title="Delete Complaint"
                      aria-label={`Delete complaint for ${complaint.rollNumber}`}
                      onClick={() => onRequestDelete(complaint)}
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
