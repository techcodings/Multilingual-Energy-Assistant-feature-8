import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translation files
import en from "./en.json";
import bn from "./bn.json";

// Add new language translations here
const ja = {
  title: "多言語エネルギーアシスタント",
  ask_placeholder: "エネルギーについて質問してください (日本語)...",
  send: "送信",
  language: "言語",
  api_base: "APIベースURL",
  speak: "話す",
  stop: "停止",
  upload: "画像をアップロード",
  datasets: "データセット",
  charts: "チャート",
  map: "地図",
  scenario: "シナリオシミュレーション",
  confidence: "信頼度",
  recommendations: "推奨事項",
};

const zh = {
  title: "多语言能源助手",
  ask_placeholder: "请询问能源问题 (中文)...",
  send: "发送",
  language: "语言",
  api_base: "API 基础网址",
  speak: "说话",
  stop: "停止",
  upload: "上传图片",
  datasets: "数据集",
  charts: "图表",
  map: "地图",
  scenario: "情景模拟",
  confidence: "置信度",
  recommendations: "建议",
};

// Extend more languages similarly if needed (fr, de, ko, etc.)

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    bn: { translation: bn },
    ja: { translation: ja },
    zh: { translation: zh },
  },
  lng: localStorage.getItem("lang") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
