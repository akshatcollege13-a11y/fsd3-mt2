import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { CATEGORIES } from "../services/complaint.service";

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "",
  location: "",
  description: ""
};

function validateForm(values) {
  const errors = {};

  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName = "Student name must be at least 2 characters.";
  }

  if (!values.rollNumber.trim() || values.rollNumber.trim().length < 2) {
    errors.rollNumber = "Please enter a valid roll number.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.category) {
    errors.category = "Please select a complaint category.";
  }

  if (!values.location.trim() || values.location.trim().length < 2) {
    errors.location = "Please specify the exact location (e.g., Block B, Room 204).";
  }

  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters long.";
  }

  return errors;
}

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim().toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim()
    };

    const success = await onSubmit(payload);
    if (success) {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name <span className="required-mark">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className={`form-input ${errors.studentName ? "input-error" : ""}`}
            placeholder="e.g., Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.studentName && (
            <p className="field-error">{errors.studentName}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number <span className="required-mark">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className={`form-input ${errors.rollNumber ? "input-error" : ""}`}
            placeholder="e.g., 22CSE104"
            value={formData.rollNumber}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.rollNumber && (
            <p className="field-error">{errors.rollNumber}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="required-mark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? "input-error" : ""}`}
            placeholder="e.g., aarav@college.edu"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category <span className="required-mark">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-select ${errors.category ? "input-error" : ""}`}
            value={formData.category}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <p className="field-error">{errors.category}</p>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="location" className="form-label">
            Location <span className="required-mark">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-input ${errors.location ? "input-error" : ""}`}
            placeholder="e.g., Academic Block A, 2nd Floor, Lab 203"
            value={formData.location}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.location && <p className="field-error">{errors.location}</p>}
        </div>

        <div className="form-group form-group-full">
          <div className="label-row">
            <label htmlFor="description" className="form-label">
              Complaint Description <span className="required-mark">*</span>
            </label>
            <span className="char-counter">
              {formData.description.length}/1000
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            rows="4"
            maxLength={1000}
            className={`form-textarea ${errors.description ? "input-error" : ""}`}
            placeholder="Describe the issue clearly (minimum 10 characters)..."
            value={formData.description}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.description && (
            <p className="field-error">{errors.description}</p>
          )}
        </div>
      </div>

      <div className="form-footer">
        <p className="form-note">
          Initial status is automatically set to <strong>Pending</strong> upon
          submission.
        </p>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={17} className="spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send size={17} />
              Submit Complaint
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default ComplaintForm;
