import { User } from "../features/users/models/user";

export interface Absence {
    id: number;
    date: Date;
    motif: string;
    justificatif?: string;
    status: AbsenceStatus;
    enseignant: User;
    remplacant?: User;
  }
  
  export enum AbsenceStatus {
    EN_ATTENTE = 'en attente',
    VALIDEE = 'validée',
    REJETEE = 'rejetée'  
  }
  