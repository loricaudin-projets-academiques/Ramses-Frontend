import { Ressource } from "../../ressource/models/ressource.model";
export interface Maquette {
    id: number;
    annee: string;      // "2024-2025"
    formation: string;  // "BUT Info"
    semestre: number;   // 1-6
    ressources?: Ressource[];
    createdAt: Date;
    updatedAt: Date;
  }