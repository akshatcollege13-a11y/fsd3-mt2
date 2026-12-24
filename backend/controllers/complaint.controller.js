const mongoose = require("mongoose");
const Complaint = require("../models/Complaint");

// Escape special characters before building a safe case-insensitive regex
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Extract readable validation messages from Mongoose errors
const formatValidationError = (error) => {
  if (error.name === "ValidationError") {
    return Object.values(error.errors)
      .map((err) => err.message)
      .join(". ");
  }
  return error.message;
};

// POST /api/complaints - Create a new complaint
exports.createComplaint = async (req, res) => {
  try {
    const { studentName, rollNumber, email, category, location, description } =
      req.body || {};

    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: "Pending" // Always start new complaints with Pending status
    });

    res.status(201).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: formatValidationError(error) });
    }
    res.status(500).json({ message: "Failed to create complaint" });
  }
};

// GET /api/complaints - Get all complaints with optional search and filters
exports.getComplaints = async (req, res) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      filter.rollNumber = {
        $regex: escapeRegex(rollNumber.trim()),
        $options: "i"
      };
    }

    if (category && category.trim() && category !== "All") {
      filter.category = category.trim();
    }

    if (status && status.trim() && status !== "All") {
      filter.status = status.trim();
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch complaints" });
  }
};

// GET /api/complaints/:id - Get a single complaint by ID
exports.getComplaintById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID format" });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch complaint details" });
  }
};

// PUT /api/complaints/:id - Update complaint details or status
exports.updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID format" });
    }

    const allowedFields = [
      "studentName",
      "rollNumber",
      "email",
      "category",
      "location",
      "description",
      "status"
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "Please provide at least one field to update" });
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: formatValidationError(error) });
    }
    res.status(500).json({ message: "Failed to update complaint" });
  }
};

// DELETE /api/complaints/:id - Delete a complaint
exports.deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid complaint ID format" });
    }

    const complaint = await Complaint.findByIdAndDelete(id);
    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.status(200).json({
      message: "Complaint deleted successfully",
      id: complaint._id
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete complaint" });
  }
};
