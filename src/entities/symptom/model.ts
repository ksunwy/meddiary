export interface Symptom {
  id: string;

  title: string;

  severity: 1 | 2 | 3 | 4 | 5;

  notes?: string;

  startDate: string;

  endDate?: string;

  isOngoing: boolean;
}