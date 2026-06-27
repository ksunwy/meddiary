import { create } from "zustand";

interface AppStore {
    initialized: boolean;

    setInitialized: (
        initialized: boolean
    ) => void;
}

export const useAppStore =
    create<AppStore>((set) => ({
        initialized: false,

        setInitialized: (initialized) =>
            set({ initialized })
    }));