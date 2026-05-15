const Activity = require("../models/activity");

// GET all activities
const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET activities for a specific user
const getUserActivities = async (req, res) => {
  try {
    const activities = await Activity.find({ user: req.user._id}).sort({
      date: -1,
    });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create a new activity
const createActivity = async (req, res) => {
  try {
    console.log("Request body:", req.body);
    const { activityType, description, distance, duration, date} =
      req.body;

    const activity = new Activity({
      activityType,
      description,
      distance,
      duration,
      date,
      user: req.user._id, // Use authenticated user's ID  
    });

    const saved = await activity.save();
    console.log("Saved activity:", saved);
    res.status(201).json(saved);
  } catch (err) {
    console.error("Save error:", err.message);
    res.status(400).json({ message: err.message });
  }
};

// DELETE an activity
const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);
    if (!activity)
      return res.status(404).json({ message: "Activity not found" });
    res.json({ message: "Activity deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getActivities,
  getUserActivities,
  createActivity,
  deleteActivity,
};
