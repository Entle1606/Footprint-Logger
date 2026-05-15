const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();
const {
  getActivities,
  getUserActivities,
  createActivity,
  deleteActivity,
} = require("../controllers/activityController");

// GET /api/activities - get all activities
router.get("/", getActivities);

// GET /api/activities/user/:userId - get activities for a specific user
router.get("/user/:userId", getUserActivities);

// POST /api/activities - create a new activity
router.post("/", createActivity);

// DELETE /api/activities/:id - delete an activity
router.delete("/:id", deleteActivity);

module.exports = router;
