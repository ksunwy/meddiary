import Dexie from "dexie";

export class HealthDatabase extends Dexie {
  diseases!: Dexie.Table<any, string>;

  symptoms!: Dexie.Table<any, string>;

  visits!: Dexie.Table<any, string>;

  analyses!: Dexie.Table<any, string>;

  files!: Dexie.Table<any, string>;

  constructor() {
    super("health-db");

    this.version(1).stores({
      diseases: "id,status",

      symptoms: "id,date",

      visits: "id,date",

      analyses: "id,date",

      files: "id,entityId"
    });
  }
}

export const db = new HealthDatabase();