export interface Analysis {
  id: string;

  title: string;

  laboratory?: string;

  date: string;

  comment?: string;

  fileIds: string[];
}