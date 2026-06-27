import { create } from "zustand";

import { db } from "../shared/db/database";

import type { Disease } from "../entities/disease/model";

interface DiseaseStore {
    diseases: Disease[];

    load: () => Promise<void>;

    add: (
        disease: Disease
    ) => Promise<void>;

    remove: (
        id: string
    ) => Promise<void>;
}

export const useDiseaseStore =
    create<DiseaseStore>((set) => ({
        diseases: [],

        load: async () => {
            const diseases =
                await db.diseases.toArray();

            set({
                diseases,
            });
        },

        add: async (disease) => {
            await db.diseases.add(disease);

            const diseases =
                await db.diseases.toArray();

            set({ diseases });
        },

        remove: async (id) => {
            await db.diseases.delete(id);

            const diseases =
                await db.diseases.toArray();

            set({ diseases });
        },
    }));