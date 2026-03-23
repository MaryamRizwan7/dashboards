import React from "react";
import Dashboard from "./components/Dashboard.jsx";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "30px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>User Dashboard</h1>
      <Dashboard />
    </div>
  );
}

export default App;