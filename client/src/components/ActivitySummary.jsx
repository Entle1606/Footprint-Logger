import React, { useEffect, useState } from "react";

const COLORS = {
  transport: "#ef4444",
  food: "#f97316",
  energy: "#eab308",
  shopping: "#8b5cf6",
  waste: "#22c55e",
};

const ActivitySummary = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState("table"); // 'table' | 'chart'

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch("/api/activities");
        if (!res.ok) throw new Error("Failed to fetch activities");
        const data = await res.json();
        setActivities(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  // Aggregate emissions by type
  const emissionsByType = activities.reduce((acc, act) => {
    const type = act.activityType || "other";
    acc[type] = (acc[type] || 0) + (act.emissions || 0);
    return acc;
  }, {});

  const totalEmissions = Object.values(emissionsByType).reduce(
    (a, b) => a + b,
    0,
  );

  const chartData = Object.entries(emissionsByType).map(([type, value]) => ({
    type,
    value,
    percent:
      totalEmissions > 0 ? ((value / totalEmissions) * 100).toFixed(1) : 0,
    color: COLORS[type] || "#94a3b8",
  }));

  // Simple SVG bar chart
  const maxValue = Math.max(...chartData.map((d) => d.value), 1);
  const barWidth = 48;
  const chartHeight = 160;
  const gap = 24;

  if (loading)
    return (
      <div className="card">
        <p className="loading-text">Loading activities...</p>
      </div>
    );
  if (error)
    return (
      <div className="card">
        <p className="error-text">Error: {error}</p>
      </div>
    );

  return (
    <div className="card activity-summary">
      <div className="card-header">
        <span className="card-icon">📊</span>
        <h2>Emissions Summary</h2>
        <div className="view-toggle">
          <button
            className={`toggle-btn ${view === "table" ? "active" : ""}`}
            onClick={() => setView("table")}
          >
            Table
          </button>
          <button
            className={`toggle-btn ${view === "chart" ? "active" : ""}`}
            onClick={() => setView("chart")}
          >
            Chart
          </button>
        </div>
      </div>

      <div className="total-badge">
        Total: <strong>{totalEmissions.toFixed(2)} kg CO₂</strong>
      </div>

      {view === "chart" && (
        <div className="chart-container">
          {chartData.length === 0 ? (
            <p className="empty-text">No data yet. Log some activities!</p>
          ) : (
            <svg
              width={chartData.length * (barWidth + gap)}
              height={chartHeight + 60}
              className="bar-chart"
            >
              {chartData.map((d, i) => {
                const barH = (d.value / maxValue) * chartHeight;
                const x = i * (barWidth + gap);
                const y = chartHeight - barH;
                return (
                  <g key={d.type}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barH}
                      fill={d.color}
                      rx="4"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={chartHeight + 16}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#94a3b8"
                    >
                      {d.type}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#e2e8f0"
                    >
                      {d.percent}%
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      )}

      {view === "table" && (
        <div className="table-container">
          {activities.length === 0 ? (
            <p className="empty-text">No activities logged yet.</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Emissions (kg CO₂)</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((act, i) => (
                  <tr key={act._id || i}>
                    <td>
                      {act.date ? new Date(act.date).toLocaleDateString() : "—"}
                    </td>
                    <td>
                      <span
                        className="type-badge"
                        style={{
                          background: COLORS[act.activityType] || "#94a3b8",
                        }}
                      >
                        {act.activityType || "other"}
                      </span>
                    </td>
                    <td>{act.description}</td>
                    <td>{(act.emissions || 0).toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default ActivitySummary;
