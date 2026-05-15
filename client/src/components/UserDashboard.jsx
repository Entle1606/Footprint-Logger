import React, { useEffect, useState } from "react";

const COMMUNITY_AVERAGE_KG = 12.5; // example daily community average in kg CO2

const UserDashboard = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/activities");
        if (!res.ok) throw new Error("Failed to fetch user logs");
        const data = await res.json();
        setLogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const totalEmissions = logs.reduce(
    (sum, log) => sum + (log.emissions || 0),
    0,
  );
  const avgDaily = logs.length > 0 ? totalEmissions / logs.length : 0;
  const comparedToCommunity = avgDaily - COMMUNITY_AVERAGE_KG;
  const comparedPercent =
    COMMUNITY_AVERAGE_KG > 0
      ? ((comparedToCommunity / COMMUNITY_AVERAGE_KG) * 100).toFixed(1)
      : 0;

  const recentLogs = [...logs]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  if (loading)
    return (
      <div className="card">
        <p className="loading-text">Loading dashboard...</p>
      </div>
    );
  if (error)
    return (
      <div className="card">
        <p className="error-text">Error: {error}</p>
      </div>
    );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <span className="card-icon">🌍</span>
        <h2>Your Dashboard</h2>
      </div>

      {/* Stats Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Total Emissions</p>
          <p className="stat-value">{totalEmissions.toFixed(2)}</p>
          <p className="stat-unit">kg CO₂</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">Activities Logged</p>
          <p className="stat-value">{logs.length}</p>
          <p className="stat-unit">entries</p>
        </div>

        <div className="stat-card">
          <p className="stat-label">Daily Average</p>
          <p className="stat-value">{avgDaily.toFixed(2)}</p>
          <p className="stat-unit">kg CO₂/day</p>
        </div>

        <div
          className={`stat-card ${comparedToCommunity > 0 ? "stat-card--bad" : "stat-card--good"}`}
        >
          <p className="stat-label">vs Community Avg</p>
          <p className="stat-value">
            {comparedToCommunity > 0 ? "+" : ""}
            {comparedPercent}%
          </p>
          <p className="stat-unit">
            {comparedToCommunity > 0 ? "⬆ above average" : "⬇ below average"}
          </p>
        </div>
      </div>

      {/* Community Comparison Bar */}
      <div className="card comparison-card">
        <h3>Community Comparison</h3>
        <p className="comparison-label">
          Community average: <strong>{COMMUNITY_AVERAGE_KG} kg CO₂/day</strong>
        </p>
        <div className="comparison-bar-track">
          <div
            className="comparison-bar-fill"
            style={{
              width: `${Math.min((avgDaily / (COMMUNITY_AVERAGE_KG * 2)) * 100, 100)}%`,
              background: comparedToCommunity > 0 ? "#ef4444" : "#22c55e",
            }}
          />
          <div
            className="comparison-marker"
            style={{ left: "50%" }}
            title={`Community avg: ${COMMUNITY_AVERAGE_KG} kg`}
          />
        </div>
        <div className="comparison-labels">
          <span>0</span>
          <span>Avg ({COMMUNITY_AVERAGE_KG} kg)</span>
          <span>{(COMMUNITY_AVERAGE_KG * 2).toFixed(0)} kg</span>
        </div>
      </div>

      {/* Recent Logs */}
      <div className="card recent-logs">
        <div className="card-header">
          <span className="card-icon">🕒</span>
          <h3>Recent Activity</h3>
        </div>
        {recentLogs.length === 0 ? (
          <p className="empty-text">No activities yet. Start logging!</p>
        ) : (
          <ul className="log-list">
            {recentLogs.map((log, i) => (
              <li key={log._id || i} className="log-item">
                <div className="log-meta">
                  <span className="log-type">
                    {log.activityType || "activity"}
                  </span>
                  <span className="log-date">
                    {log.date ? new Date(log.date).toLocaleDateString() : "—"}
                  </span>
                </div>
                <p className="log-desc">{log.description}</p>
                <span className="log-emissions">
                  {(log.emissions || 0).toFixed(3)} kg CO₂
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
