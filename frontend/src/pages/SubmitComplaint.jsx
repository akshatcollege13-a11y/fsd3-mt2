import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowLeft, CheckCircle2, Eye } from "lucide-react";
import ComplaintForm from "../components/ComplaintForm";
import { createComplaint } from "../services/complaint.service";

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setError("");
    setCreatedComplaint(null);

    try {
      const saved = await createComplaint(payload);
      setCreatedComplaint(saved);
      return true;
    } catch (err) {
      setError(err.message || "Failed to submit complaint. Please try again.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h2 className="page-title">Submit Facility Complaint</h2>
          <p className="page-subtitle">
            Report issues with classrooms, laboratories, washrooms, electricity,
            or internet connectivity.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/complaints" className="btn btn-secondary">
            <ArrowLeft size={16} />
            All Complaints
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {createdComplaint && (
        <div className="alert alert-success" role="status">
          <CheckCircle2 size={18} />
          <div className="alert-body">
            <strong>Complaint submitted successfully!</strong>
            <span>
              {" "}
              Logged for <strong>{createdComplaint.rollNumber}</strong> under{" "}
              <strong>{createdComplaint.category}</strong> with status{" "}
              <strong>{createdComplaint.status}</strong>.
            </span>
          </div>
          <Link
            to={`/complaints/${createdComplaint._id}`}
            className="btn btn-sm btn-secondary"
          >
            <Eye size={15} />
            View Details
          </Link>
        </div>
      )}

      <ComplaintForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
    </div>
  );
}

export default SubmitComplaint;
