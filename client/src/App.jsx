import React, { useState, useEffect } from "react";
import Auth from "./components/Auth";
import ActivityInput from "./components/ActivityInput";
import ActivitySummary from "./components/ActivitySummary";
import UserDashboard from "./components/UserDashboard";
import "./App.css";

const TABS = [
  { id: "dashboard", label: "🌍 Dashboard" },
  { id: "log", label: "📝 Log Activity" },
  { id: "summary", label: "📊 Summary" },
];

const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [refreshKey, setRefreshKey] = useState(0);

  // Check for existing session on load
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
  };

  const handleActivityAdded = () => {
    setRefreshKey((k) => k + 1);
    setActiveTab("summary");
  };

  if (!user) return <Auth onLogin={handleLogin} />;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-icon">🌱</span>
          <div>
            <h1 className="brand-title">Footprint Logger</h1>
            <p className="brand-sub">Track your carbon footprint</p>
          </div>
        </div>
        <nav className="tab-nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "tab-btn--active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="header-user">
          <span className="user-name">👤 {user.name}</span>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="app-main">
        {activeTab === "dashboard" && (
          <UserDashboard key={`dashboard-${refreshKey}`} token={token} />
        )}
        {activeTab === "log" && (
          <ActivityInput onActivityAdded={handleActivityAdded} token={token} />
        )}
        {activeTab === "summary" && (
          <ActivitySummary key={`summary-${refreshKey}`} token={token} />
        )}
      </main>

      <footer className="app-footer">
        <p>
          Footprint Logger — helping you reduce your impact, one activity at a
          time 🌿
        </p>
      </footer>
    </div>
  );
};

export default App;
