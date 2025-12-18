import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useLanguageStore } from "./useLanguageStore";

type User = {
  id: number;
  email: string;
  role: string;
  language?: "german" | "italian";
  name?: string;
};

interface AuthState {
  user: User | null;
  access: string | null;
  refresh: string | null;
  hydrated: boolean;

  setAuth: (user: User, access: string, refresh: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      access: null,
      refresh: null,
      hydrated: false,

      setAuth: (user, access, refresh) => {
        set({
          user,
          access,
          refresh,
        });

        // 🔥 SINGLE SOURCE OF TRUTH
        if (user.language) {
          useLanguageStore.getState().setLang(user.language);
        }
      },

      logout: () => {
        set({
          user: null,
          access: null,
          refresh: null,
        });

        // optional reset
        useLanguageStore.getState().setLang("german");
      },
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hydrated = true;
        }
      },
    }
  )
);
