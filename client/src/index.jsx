import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ActivityInput from "./components/ActivityInput";
import ActivitySummary from "./components/ActivitySummary";
import UserDashboard from "./components/UserDashboard";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
