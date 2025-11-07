import React, { useState, useEffect } from "react";
import { useAppStore } from "../store/useAppStore";
import i18n from "../i18n/1i8n";
import { Globe, Menu } from "lucide-react";

export default function Header({ onToggleMenu }) {
  const { language, setLanguage } = useAppStore();
  const [open, setOpen] = useState(false);

  const handleSelect = (lang) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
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
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "ko", name: "Korean", flag: "🇰🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "ru", name: "Russian", flag: "🇷🇺" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" },
  ];

  const currentLang =
    languages.find((l) => l.code === language) || languages[0];

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-[#071307]/90 backdrop-blur-md border-b border-lime-300/30 shadow-[0_2px_15px_rgba(150,255,80,0.15)] sticky top-0 z-50">
      <div className="flex items-center gap-3">
        {/* 🍔 Menu Toggle for Mobile */}
        <button className="menu-toggle lg:hidden" onClick={onToggleMenu}>
          <Menu size={20} className="text-lime-300" />
        </button>

        <h1 className="text-[#caff37] text-lg md:text-xl font-extrabold tracking-wide flex items-center gap-2 animate-fadeUp">
          ⚡ {i18n.t("title") || "Multilingual Energy Assistant"}
        </h1>
      </div>

      {/* 🌐 Language Dropdown */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="px-4 py-2 bg-[#0e1a0a] text-[#d9ffc2] border border-lime-400/40 rounded-xl 
                     hover:border-lime-300/80 hover:shadow-[0_0_10px_rgba(200,255,55,0.4)] 
                     transition-all duration-300 flex items-center gap-2 font-medium"
        >
          <Globe size={16} className="text-lime-300" />
          {currentLang.flag} {currentLang.name}
          <span className="text-lime-300 text-sm">{open ? "▲" : "▼"}</span>
        </button>

        {open && (
          <div
            className="absolute right-0 mt-2 w-44 bg-[#0d1a0a]/95 border border-lime-400/30 
                       rounded-lg shadow-lg z-50 animate-fadeIn max-h-60 overflow-y-auto backdrop-blur-md"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`block w-full text-left px-4 py-2 rounded-md flex items-center gap-2 transition-all ${
                  language === lang.code
                    ? "bg-lime-300/25 text-white font-semibold"
                    : "hover:bg-[#142814] text-gray-200"
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span>{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
