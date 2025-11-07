import React, { useState } from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import ChatPanel from "../components/ChatPanel.jsx";
import ChartsPanel from "../components/ChartsPanel.jsx";
import UploadPanel from "../components/UploadPanel.jsx";
import InsightsPanel from "../components/InsightsPanel.jsx";
import ScenarioPanel from "../components/ScenarioPanel.jsx";

export default function AssistantPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="assistant-layout">
      {/* 🌐 Sidebar (Responsive) */}
      <Sidebar
        className={sidebarOpen ? "open" : ""}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Optional Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* 💬 Main Content */}
      <div className="main-content">
        <Header onToggleMenu={() => setSidebarOpen(!sidebarOpen)} />

        <div className="chat-container">
          <div className="chat-section">
            <ChatPanel />
            <ScenarioPanel />
            <UploadPanel />
          </div>

          <div className="insight-section">
            <ChartsPanel />
            <InsightsPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
