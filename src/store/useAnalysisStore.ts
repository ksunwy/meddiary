import { create } from "zustand";
import { db } from "../shared/db/database";
import type { Analysis } from "../entities/analysis/model";

interface AnalysisStore {
    analyses: Analysis[];
    load: () => Promise<void>;
    add: (
        analysis: Analysis
    ) => Promise<void>;
    remove: (
        id: string
    ) => Promise<void>;
}

export const useAnalysisStore = create<AnalysisStore>((set) => ({
    analyses: [],

    load: async () => {
        const analyses =
            await db.analyses.toArray();

        set({ analyses });
    },

    add: async (
        analysis
    ) => {
        await db.analyses.add(
            analysis
        );

        const analyses =
            await db.analyses.toArray();

        set({ analyses });
    },

    remove: async (
        id
    ) => {
        await db.analyses.delete(id);

        const analyses =
            await db.analyses.toArray();

        set({ analyses });
    },
}));