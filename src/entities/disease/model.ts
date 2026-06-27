export interface Disease {
  id: string;

  title: string;

  status:
    | "active"
    | "resolved"
    | "chronic";

  startDate: string;

  endDate?: string;

  isOngoing: boolean;

  notes?: string;

  createdAt: string;
}