import { create } from "zustand";

type AppLanguage = "german" | "italian";

export const useLanguageStore = create<{
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
}>((set) => ({
  lang: "italian", 
  setLang: (lang) => set({ lang }),
}));
