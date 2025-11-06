import React from "react"
import Header from "../components/Header.jsx"
import ChatPanel from "../components/ChatPanel.jsx"

import ChartsPanel from "../components/ChartsPanel.jsx"
import UploadPanel from "../components/UploadPanel.jsx"
import InsightsPanel from "../components/InsightsPanel.jsx"
import ScenarioPanel from "../components/ScenarioPanel.jsx"

export default function AssistantPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#041005] to-[#010802] text-[#eaffdf]">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="space-y-4 md:space-y-5">
          <ChatPanel />
          <ScenarioPanel />
          <UploadPanel />
        </div>
        <div className="space-y-4 md:space-y-5">
         
          <ChartsPanel />
          <InsightsPanel />
        </div>
      </div>
    </div>
  )
}
