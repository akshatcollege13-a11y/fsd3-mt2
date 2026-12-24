import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Hash,
  Loader2,
  Mail,
  MapPin,
  Save,
  Tag,
  Trash2,
  User
} from "lucide-react";
import {
  STATUSES,
  deleteComplaint,
  getComplaintById,
  updateComplaint
} from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";

const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchDetails = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
      setSelectedStatus(data.status);
    } catch (err) {
      setError(err.message || "Complaint not found.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const handleSaveStatus = async () => {
    if (!complaint) return;
    setSaving(true);
    setError("");
    setSuccessMsg("");
    try {
      const updated = await updateComplaint(complaint._id, {
        status: selectedStatus
      });
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setSuccessMsg(`Complaint status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!complaint) return;
    setDeleting(true);
    setError("");
    try {
      await deleteComplaint(complaint._id);
      navigate("/complaints", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <Loader2 size={28} className="spin" />
          <p>Loading complaint details...</p>
        </div>
      </div>
    );
  }

  if (error && !complaint) {
    return (
      <div className="page-container">
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          <ArrowLeft size={16} />
          Back to All Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            <ArrowLeft size={15} />
            Back to All Complaints
          </Link>
          <div className="detail-title-row">
            <h2 className="page-title">Complaint Details</h2>
            <StatusBadge status={complaint.status} />
          </div>
          <p className="page-subtitle">
            Submitted on {formatDateTime(complaint.createdAt)}
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => setShowDeleteModal(true)}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="details-grid">
        {/* Main Description & Facility Info */}
        <section className="panel-card">
          <h3 className="panel-title detail-section-heading">
            Issue Description
          </h3>
          <div className="meta-chip-row">
            <span className="detail-chip">
              <Tag size={14} />
              {complaint.category}
            </span>
            <span className="detail-chip">
              <MapPin size={14} />
              {complaint.location}
            </span>
          </div>
          <div className="description-box">{complaint.description}</div>

          <h3 className="panel-title detail-section-heading section-spacer">
            Student Information
          </h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">
                <User size={14} />
                Student Name
              </span>
              <span className="info-value">{complaint.studentName}</span>
            </div>
            <div className="info-item">
              <span className="info-label">
                <Hash size={14} />
                Roll Number
              </span>
              <span className="info-value">{complaint.rollNumber}</span>
            </div>
            <div className="info-item info-item-full">
              <span className="info-label">
                <Mail size={14} />
                Email Address
              </span>
              <a
                href={`mailto:${complaint.email}`}
                className="info-value info-link"
              >
                {complaint.email}
              </a>
            </div>
          </div>
        </section>

        {/* Status Management Sidebar Card */}
        <aside className="panel-card status-panel">
          <h3 className="panel-title detail-section-heading">
            Manage Status
          </h3>
          <p className="panel-subtitle">
            Update the current resolution stage for this complaint.
          </p>

          <div className="status-control-group">
            <label htmlFor="statusSelect" className="form-label">
              Complaint Status
            </label>
            <select
              id="statusSelect"
              className="form-select"
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              disabled={saving}
            >
              {STATUSES.map((statusOption) => (
                <option key={statusOption} value={statusOption}>
                  {statusOption}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={handleSaveStatus}
            disabled={saving || selectedStatus === complaint.status}
          >
            {saving ? (
              <>
                <Loader2 size={16} className="spin" />
                Updating...
              </>
            ) : (
              <>
                <Save size={16} />
                Update Status
              </>
            )}
          </button>

          <div className="timeline-box">
            <div className="timeline-row">
              <Calendar size={15} />
              <div>
                <span className="timeline-label">Created</span>
                <span className="timeline-value">
                  {formatDateTime(complaint.createdAt)}
                </span>
              </div>
            </div>
            <div className="timeline-row">
              <Calendar size={15} />
              <div>
                <span className="timeline-label">Last Updated</span>
                <span className="timeline-value">
                  {formatDateTime(complaint.updatedAt)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-icon-danger">
              <Trash2 size={22} />
            </div>
            <h3 className="modal-title">Delete Complaint?</h3>
            <p className="modal-text">
              This will permanently remove the complaint from{" "}
              <strong>{complaint.studentName}</strong> (
              <strong>{complaint.rollNumber}</strong>). Are you sure you want to
              continue?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowDeleteModal(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <Loader2 size={16} className="spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete Permanently"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComplaintDetails;
