import { User } from "../../users/models/user";

export interface Absence {
  id?: number;
  dateDebut: Date;
  dateFin: Date;
  justification: string;
  justificationURL?: string | null;
  status: AbsenceStatus;
  user?: User;
  userId: number;
  remplacant?: User;
}

export enum AbsenceStatus {
  EN_ATTENTE = 'PENDING', 
  VALIDEE = 'JUSTIFIED',  
  REJETEE = 'UNJUSTIFIED',   
}
