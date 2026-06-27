export interface Visit {
  id: string;

  doctorName: string;

  specialization: string;

  clinic?: string;

  visitDate: string;

  diagnosis?: string;

  recommendations?: string;
}