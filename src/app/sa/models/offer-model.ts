import { User } from "app/features/users/models/user";
import { Company } from "./company-model";

export enum OfferStatus {
  OPEN = 'OPEN',
  FILLED = 'FILLED',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED'
}

export enum OfferContractType {
  INTERNSHIP = 'INTERNSHIP',
  APPRENTICESHIP = 'APPRENTICESHIP'
}

export interface Offre {
  id: number;
  title: string;
  description: string;
  location: string;
  contractType: OfferContractType;
  startDate: Date;
  duration: number;
  status: OfferStatus;
  tutor?: User;
  tutorId?: string;
  student?: User;
  studentId?: string;
  createdAt: Date;
  company_id: string;
  company: Company;
}