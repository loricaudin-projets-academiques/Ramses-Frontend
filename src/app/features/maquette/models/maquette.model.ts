import { Ressource } from "../../ressource/models/ressource.model";
export interface Maquette {
    id: number;
    annee_id: number;
    formation: string;
    semestre_id: number;
    ressources?: Ressource[];
    createdAt: Date;
    updatedAt: Date;
  }