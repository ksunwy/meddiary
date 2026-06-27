import { db } from "./database";
import { generateId } from "../utils/id";

export async function saveFile(
  entityId: string,
  file: File
) {
  await db.files.add({
    id: generateId(),
    entityId,
    fileName: file.name,
    mimeType: file.type,
    blob: file,
    createdAt:
      new Date().toISOString(),
  });
}