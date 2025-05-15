import { User } from "app/features/users/models/user";
import { Offer } from "./offer-model";
import { Job } from "./job-model";

export interface Company {
  id_company: string;
  name: string;
  naf_code: string;
  address: string;
  blacklisted: boolean;
  validated: boolean;
  created_date: Date;
  updated_date: Date;
  job_offers: Offer[];
  jobs: Job[];
  contact_employes: ContactEmployee[];
  company_comment: CompanyComment[];
}

export interface ContactEmployee {
  contact_id: string;
  name: string;
  email?: string;
  phone?: string;
  archived: boolean;
  status?: StatusCompany;
  company_id: string;
  company: Company;

  tutored?: Job;
}

// remplacer par le type de travail de l'employé
export enum StatusCompany {
  RH = 'RH',
  DIRECTOR = 'DIRECTOR',
  CTO = 'CTO',
  EMPLOYEE = 'EMPLOYEE'
}

export interface CompanyComment {
  id: string;
  author_id: number;
  company_id: string;
  company: Company;
  author: User;
  content: string;
  created_at: Date;
  updated_at: Date;
}
