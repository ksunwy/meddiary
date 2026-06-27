export interface StoredFile {
  id: string;
  entityId: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  createdAt: string;
}