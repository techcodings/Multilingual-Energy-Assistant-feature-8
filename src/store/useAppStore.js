import { create } from "zustand";

export const useAppStore = create((set, get) => ({
  // 🌍 API + Language
  apiBase: localStorage.getItem("apiBase") || "http://localhost:8000",
  language: localStorage.getItem("lang") || "en",
  setApiBase: (v) => {
    localStorage.setItem("apiBase", v);
    set({ apiBase: v });
  },
  setLanguage: (v) => {
    localStorage.setItem("lang", v);
    set({ language: v });
  },

  // 💬 Multi-Chat system
  chats: JSON.parse(localStorage.getItem("chats") || "[]"),
  currentChatId: null,
  messages: [],
  mapFeatures: [],
  charts: [],
  recommendations: [],
  confidence: null,

  // 🆕 Start new chat
  startNewChat: () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
      insights: {
        mapFeatures: [],
        charts: [],
        recommendations: [],
        confidence: null,
      },
      createdAt: new Date().toISOString(),
    };

    const updatedChats = [newChat, ...get().chats];
    localStorage.setItem("chats", JSON.stringify(updatedChats));

    set({
      chats: updatedChats,
      currentChatId: newChat.id,
      messages: [],
      mapFeatures: [],
      charts: [],
      recommendations: [],
      confidence: null,
    });
  },

  // 💾 Save current chat automatically
  saveCurrentChat: () => {
    const {
      chats,
      currentChatId,
      messages,
      mapFeatures,
      charts,
      recommendations,
      confidence,
    } = get();

    if (!currentChatId) return;

    const updated = chats.map((chat) =>
      chat.id === currentChatId
        ? {
            ...chat,
            messages,
            insights: { mapFeatures, charts, recommendations, confidence },
          }
        : chat
    );

    localStorage.setItem("chats", JSON.stringify(updated));
    set({ chats: updated });
  },

  // 📂 Load existing chat
  loadChat: (id) => {
    const chat = get().chats.find((c) => c.id === id);
    if (!chat) return;

    set({
      currentChatId: id,
      messages: chat.messages,
      mapFeatures: chat.insights.mapFeatures || [],
      charts: chat.insights.charts || [],
      recommendations: chat.insights.recommendations || [],
      confidence: chat.insights.confidence || null,
    });
  },

  // 🧠 Add message
  addMessage: (m) => {
    const updatedMsgs = [...get().messages, m];
    set({ messages: updatedMsgs });
    get().saveCurrentChat();

    // ✏️ Rename chat title after first message
    if (m.role === "user" && updatedMsgs.length === 1) {
      const updated = get().chats.map((chat) =>
        chat.id === get().currentChatId
          ? { ...chat, title: m.content.slice(0, 25) }
          : chat
      );
      localStorage.setItem("chats", JSON.stringify(updated));
      set({ chats: updated });
    }
  },

  // 📊 Keep your existing insights logic
  setInsights: (payload) => {
    set({
      mapFeatures: payload.mapFeatures || [],
      charts: payload.charts || [],
      recommendations: payload.recommendations || [],
      confidence: payload.confidence ?? null,
    });
    get().saveCurrentChat(); // auto-save with insights
  },
}));
