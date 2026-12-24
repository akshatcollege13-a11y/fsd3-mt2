import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  FilterX,
  Loader2,
  PlusCircle,
  Search,
  Trash2
} from "lucide-react";
import {
  CATEGORIES,
  STATUSES,
  deleteComplaint,
  getComplaints,
  updateComplaint
} from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [searchRoll, setSearchRoll] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaints({
        rollNumber: searchRoll,
        category: categoryFilter,
        status: statusFilter
      });
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load complaints.");
    } finally {
      setLoading(false);
    }
  }, [searchRoll, categoryFilter, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadComplaints]);

  const showTemporaryFeedback = (message) => {
    setFeedback(message);
    setTimeout(() => setFeedback(""), 3500);
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    setError("");
    try {
      const updated = await updateComplaint(id, { status: newStatus });
      setComplaints((prev) => {
        const mapped = prev.map((item) => (item._id === id ? updated : item));
        if (statusFilter !== "All") {
          return mapped.filter((item) => item.status === statusFilter);
        }
        return mapped;
      });
      showTemporaryFeedback(
        `Status updated to "${newStatus}" for ${updated.rollNumber}.`
      );
    } catch (err) {
      setError(err.message || "Failed to update complaint status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setError("");
    try {
      await deleteComplaint(deleteTarget._id);
      setComplaints((prev) =>
        prev.filter((item) => item._id !== deleteTarget._id)
      );
      showTemporaryFeedback(
        `Complaint for ${deleteTarget.rollNumber} was deleted.`
      );
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
    } finally {
      setIsDeleting(false);
    }
  };

  const hasActiveFilters =
    searchRoll.trim() !== "" ||
    categoryFilter !== "All" ||
    statusFilter !== "All";

  const clearFilters = () => {
    setSearchRoll("");
    setCategoryFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2 className="page-title">All Complaints</h2>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage
            resolution progress.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/submit" className="btn btn-primary">
            <PlusCircle size={17} />
            New Complaint
          </Link>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="form-input search-input"
            placeholder="Search by Roll Number (e.g., 22CSE104)..."
            value={searchRoll}
            onChange={(event) => setSearchRoll(event.target.value)}
            aria-label="Search complaints by roll number"
          />
        </div>

        <select
          className="form-select filter-select"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          className="form-select filter-select"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={clearFilters}
          >
            <FilterX size={16} />
            Clear
          </button>
        )}
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
          <button
            type="button"
            className="alert-action"
            onClick={loadComplaints}
          >
            Retry
          </button>
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={18} />
          <span>{feedback}</span>
        </div>
      )}

      <section className="panel-card">
        <div className="panel-header">
          <h3 className="panel-title">
            Complaint Records{" "}
            {!loading && (
              <span className="count-pill">{complaints.length}</span>
            )}
          </h3>
        </div>

        {loading ? (
          <div className="loading-state">
            <Loader2 size={28} className="spin" />
            <p>Fetching complaints...</p>
          </div>
        ) : (
          <ComplaintList
            complaints={complaints}
            onStatusChange={handleStatusChange}
            onRequestDelete={(complaint) => setDeleteTarget(complaint)}
            updatingId={updatingId}
          />
        )}
      </section>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-icon-danger">
              <Trash2 size={22} />
            </div>
            <h3 className="modal-title">Delete Complaint?</h3>
            <p className="modal-text">
              Are you sure you want to permanently delete the complaint
              submitted by <strong>{deleteTarget.studentName}</strong> (
              <strong>{deleteTarget.rollNumber}</strong>) for{" "}
              <strong>{deleteTarget.category}</strong>? This action cannot be
              undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete Complaint"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Complaints;
