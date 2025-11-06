
import { create } from 'zustand'

export const useAppStore = create((set,get)=> ({
  apiBase: localStorage.getItem('apiBase') || 'http://localhost:8000',
  language: localStorage.getItem('lang') || 'en',
  messages: [],
  mapFeatures: [],
  charts: [],
  recommendations: [],
  confidence: null,
  setApiBase: (v)=>{ localStorage.setItem('apiBase', v); set({apiBase:v}) },
  setLanguage: (v)=>{ localStorage.setItem('lang', v); set({language:v}) },
  addMessage: (m)=> set({ messages: [...get().messages, m] }),
  setInsights: (payload)=> set(payload),
}))
