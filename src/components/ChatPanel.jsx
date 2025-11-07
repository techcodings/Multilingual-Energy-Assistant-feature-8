import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAppStore } from "../store/useAppStore";
import { ask } from "../utils/api";
import TTSButton from "./TTSButton";

export default function ChatPanel() {
  const { t } = useTranslation(); // ✅ hook for translations
  const { apiBase, language, addMessage, setInsights, messages } = useAppStore();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const onSend = async () => {
    if (!text.trim()) return;
    const userMsg = { role: "user", content: text, ts: Date.now() };
    addMessage(userMsg);
    setBusy(true);
   const resp = await ask(apiBase, { query: text, lang: language });
const botMsg = { role: 'assistant', content: resp.answer, ts: Date.now() };
addMessage(botMsg);
setInsights({
  mapFeatures: resp.mapFeatures || [],
  charts: resp.charts || [],
  recommendations: resp.recommendations || [],
  confidence: resp.confidence ?? null,
});

    setBusy(false);
    setText("");
  };

  return (
    <div className="card h-full flex flex-col animate-fadeUp">
      <div className="font-semibold text-[1rem] mb-2 text-accent">{t("charts")}</div>

      <div className="flex-1 overflow-auto space-y-2 pr-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`chat-message ${m.role === "user" ? "user" : "assistant"}`}
          >
            <div
              className={`text-xs mb-1 ${
                m.role === "user" ? "text-gray-700" : "text-accent-soft"
              }`}
            >
              {m.role === "user" ? "You" : "Assistant"}
            </div>
            <div className="whitespace-pre-wrap">{m.content}</div>

            {m.role === "assistant" && (
              <div className="mt-2">
                <TTSButton text={m.content} />
              </div>
            )}
          </div>
        ))}

        {busy && <div className="animate-pulse text-accent-soft text-sm">Thinking…</div>}
      </div>

      <div className="mt-3 flex gap-2">
        <input
          className="input"
          placeholder={t("ask_placeholder")}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSend()}
        />
        <button className="btn" onClick={onSend}>
          {t("send")}
        </button>
      </div>
    </div>
  );
}
