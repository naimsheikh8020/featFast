import { create } from "zustand";

type AppLanguage = "german" | "italian";

export const useLanguageStore = create<{
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
}>((set) => ({
  lang: "german", 
  setLang: (lang) => set({ lang }),
}));
// import { create } from "zustand";

// export const useLanguageStore = create((set) => ({
//   lang: "german", // default language
//   setLang: (lang) => set({ lang }),
// }));

