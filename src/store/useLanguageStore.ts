import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AppLanguage = "german" | "italian";

interface LanguageState {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: "german",
      setLang: (lang) => set({ lang }),
    }),
    {
      name: "language-storage",
    }
  )
);

// import { create } from "zustand";

// export const useLanguageStore = create((set) => ({
//   lang: "german", // default language
//   setLang: (lang) => set({ lang }),
// }));

