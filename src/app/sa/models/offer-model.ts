import { User } from "app/features/users/models/user";
import { Company } from "./company-model";

export enum OfferStatus {
  OPEN,
  FILLED,
  CLOSED,
  CANCELLED
}

export enum OfferContractType {
  INTERNSHIP,
  APPRENTICESHIP
}

export interface Offer {
  id: string;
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
  company_id?: string;
  company?: Company;
}