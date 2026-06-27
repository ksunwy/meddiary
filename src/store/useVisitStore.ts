import { create } from "zustand";
import { db } from "../shared/db/database";
import type { Visit } from "../entities/visit/model";

interface VisitStore {
    visits: Visit[];
    load: () => Promise<void>;
    add: (
        visit: Visit
    ) => Promise<void>;
    remove: (
        id: string
    ) => Promise<void>;
}

export const useVisitStore = create<VisitStore>((set) => ({
    visits: [],

    load: async () => {
        const visits =
            await db.visits.toArray();

        set({ visits });
    },

    add: async (visit) => {
        await db.visits.add(visit);

        const visits =
            await db.visits.toArray();

        set({ visits });
    },

    remove: async (id) => {
        await db.visits.delete(id);

        const visits =
            await db.visits.toArray();

        set({ visits });
    },
}));