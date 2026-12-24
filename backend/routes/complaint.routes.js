const express = require("express");
const router = express.Router();
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint
} = require("../controllers/complaint.controller");

router.route("/").post(createComplaint).get(getComplaints);
router
  .route("/:id")
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

module.exports = router;
