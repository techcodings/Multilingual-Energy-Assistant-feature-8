import React from "react";
import Sidebar from "../components/Sidebar.jsx";
import Header from "../components/Header.jsx";
import ChatPanel from "../components/ChatPanel.jsx";
import ChartsPanel from "../components/ChartsPanel.jsx";
import UploadPanel from "../components/UploadPanel.jsx";
import InsightsPanel from "../components/InsightsPanel.jsx";
import ScenarioPanel from "../components/ScenarioPanel.jsx";

export default function AssistantPage() {
  return (
    <div className="assistant-layout">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="main-content">
        <Header />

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
