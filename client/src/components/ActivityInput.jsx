import React, { useState } from "react";

const ActivityInput = ({ onActivityAdded }) => {
  const [formData, setFormData] = useState({
    activityType: "",
    description: "",
    distance: "",
    duration: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const activityTypes = [
    { value: "transport", label: "🚗 Transport", icon: "🚗" },
    { value: "food", label: "🍽️ Food", icon: "🍽️" },
    { value: "energy", label: "⚡ Energy", icon: "⚡" },
    { value: "shopping", label: "🛍️ Shopping", icon: "🛍️" },
    { value: "waste", label: "♻️ Waste", icon: "♻️" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to log activity");

      const data = await response.json();
      setMessage({ type: "success", text: "Activity logged successfully!" });
      setFormData({
        activityType: "",
        description: "",
        distance: "",
        duration: "",
        date: new Date().toISOString().split("T")[0],
      });
      if (onActivityAdded) onActivityAdded(data);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card activity-input">
      <div className="card-header">
        <span className="card-icon">📝</span>
        <h2>Log an Activity</h2>
      </div>

      {message && (
        <div className={`alert alert--${message.type}`}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="activityType">Activity Type</label>
          <select
            id="activityType"
            name="activityType"
            value={formData.activityType}
            onChange={handleChange}
            required
          >
            <option value="">Select a type...</option>
            {activityTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="e.g. Drove to work, ate beef burger..."
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="distance">Distance (km)</label>
            <input
              type="number"
              id="distance"
              name="distance"
              value={formData.distance}
              onChange={handleChange}
              placeholder="0"
              min="0"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="duration">Duration (min)</label>
            <input
              type="number"
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? "Logging..." : "+ Log Activity"}
        </button>
      </form>
    </div>
  );
};

export default ActivityInput;
