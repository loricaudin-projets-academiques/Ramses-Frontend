import { Ressource } from "../../ressource/models/ressource.model";
import { User } from "../../users/models/user";
export interface Affectation {
    id: number;
    ressourceId: number;
    enseignantId: number;
    heuresCM: number;
    heuresTD: number;
    heuresTP: number;
    ressource?: Ressource;
    enseignant?: User;
    createdAt: Date;
    updatedAt: Date;
  }