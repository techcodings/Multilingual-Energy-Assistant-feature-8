import React from "react";
import { useAppStore } from "../store/useAppStore";
import {
  Plus,
  MessageSquare,
  BarChart3,
  Upload,
  Settings,
  Zap,
  X,
} from "lucide-react";

export default function Sidebar({ className = "", onClose }) {
  const { chats, startNewChat, loadChat, currentChatId } = useAppStore();

  return (
    <aside className={`sidebar ${className}`}>
      {/* ✖ Close button (visible only on mobile) */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-lime-300 hover:text-lime-100 lg:hidden"
      >
        <X size={22} />
      </button>

      {/* ============ TOP SECTION ============ */}
      <div className="sidebar-top">
        <div className="sidebar-logo">
          <Zap className="logo-icon" />
          <h2>ENERGYVERSE</h2>
        </div>

        <button onClick={startNewChat} className="new-chat-btn">
          <Plus size={16} /> New Chat
        </button>

        <div className="chat-history">
          <p className="history-title">Recent</p>

          {chats.length === 0 ? (
            <p className="text-gray-400 text-sm px-3 py-2 italic">
              No chats yet
            </p>
          ) : (
            chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => loadChat(chat.id)}
                className={`history-item ${
                  chat.id === currentChatId ? "active-chat" : ""
                }`}
              >
                <MessageSquare size={14} />{" "}
                {chat.title.length > 28
                  ? chat.title.slice(0, 28) + "..."
                  : chat.title}
              </button>
            ))
          )}
        </div>
      </div>

      {/* ============ BOTTOM SECTION ============ */}
      <div className="sidebar-bottom">
        <div className="bottom-nav">
          <button className="nav-item">
            <BarChart3 size={16} /> Charts
          </button>
          <button className="nav-item">
            <Upload size={16} /> Upload
          </button>
        </div>

        <div className="settings-section">
          <button className="settings-btn">
            <Settings size={16} /> Settings
          </button>
          <p className="version">v2.0 Neon</p>
        </div>
      </div>
    </aside>
  );
}
