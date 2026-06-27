import { create } from "zustand";
import { db } from "../shared/db/database";
import type { Symptom } from "../entities/symptom/model";

interface SymptomStore {
    symptoms: Symptom[];

    load: () => Promise<void>;

    add: (
        symptom: Symptom
    ) => Promise<void>;

    update: (
        id: string,
        data: Partial<Symptom>
    ) => Promise<void>;

    remove: (
        id: string
    ) => Promise<void>;
}

export const useSymptomStore = create<SymptomStore>((set) => ({
    symptoms: [],

    load: async () => {
        const symptoms =
            await db.symptoms.toArray();

        set({ symptoms });
    },

    add: async (symptom) => {
        await db.symptoms.add(symptom);

        const symptoms =
            await db.symptoms.toArray();

        set({ symptoms });
    },

    update: async (
        id,
        data
    ) => {
        await db.symptoms.update(
            id,
            data
        );

        const symptoms =
            await db.symptoms.toArray();

        set({ symptoms });
    },

    remove: async (id) => {
        await db.symptoms.delete(id);

        const symptoms =
            await db.symptoms.toArray();

        set({ symptoms });
    },
}));