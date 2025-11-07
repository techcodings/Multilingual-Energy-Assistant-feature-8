import React, { useState, useEffect } from "react";
import { useAppStore } from "../store/useAppStore";
import i18n from "../i18n/1i8n";

export default function Header() {
  const { language, setLanguage } = useAppStore();
  const [open, setOpen] = useState(false);

  const handleSelect = (lang) => {
    setLanguage(lang);
    i18n.changeLanguage(lang); // ✅ switch i18n language
    localStorage.setItem("lang", lang);
    setOpen(false);
  };

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language]);

  const languages = [
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "bn", name: "Bengali", flag: "🇧🇩" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "zh", name: "Chinese", flag: "🇨🇳" },
  ];

  const currentLang = languages.find((l) => l.code === language) || languages[0];

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-[#071307]/90 backdrop-blur-md border-b border-lime-300/30 shadow-glow animate-fadeUp">
      <h1 className="text-[#caff37] text-lg md:text-xl font-extrabold tracking-wide flex items-center gap-2">
        ⚡ {i18n.t("title")}
      </h1>

      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="px-4 py-2 bg-[#0e1a0a] text-[#d9ffc2] border border-lime-400/40 rounded-xl hover:border-lime-300/80 hover:shadow-[0_0_10px_rgba(200,255,55,0.4)] transition-all duration-300 flex items-center gap-2"
        >
          🌐 {currentLang.flag} {currentLang.name}
          <span className="text-lime-300">{open ? "▲" : "▼"}</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-40 bg-[#0d1a0a] border border-lime-400/30 rounded-lg shadow-lg z-50 animate-fadeIn max-h-60 overflow-y-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`block w-full text-left px-4 py-2 rounded-md flex items-center gap-2 ${
                  language === lang.code
                    ? "bg-lime-300/30 text-white"
                    : "hover:bg-[#142814] text-gray-200"
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
