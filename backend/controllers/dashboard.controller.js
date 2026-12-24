const Complaint = require("../models/Complaint");

// GET /api/dashboard - Get dashboard counts, category breakdown, and recent complaints
exports.getDashboardStats = async (req, res) => {
  try {
    const [
      total,
      pending,
      inProgress,
      resolved,
      recentComplaints,
      categoryCounts
    ] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: "Pending" }),
      Complaint.countDocuments({ status: "In Progress" }),
      Complaint.countDocuments({ status: "Resolved" }),
      Complaint.find().sort({ createdAt: -1 }).limit(5),
      Complaint.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1, _id: 1 } }
      ])
    ]);

    const byCategory = categoryCounts.map((item) => ({
      category: item._id,
      count: item.count
    }));

    res.status(200).json({
      total,
      pending,
      inProgress,
      resolved,
      recentComplaints,
      byCategory
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard statistics" });
  }
};
