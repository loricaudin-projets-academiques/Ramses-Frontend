import { Ressource } from "../../ressource/models/ressource.model";

export interface Planification {
    id: number;
    ressourceId: number;
    semaine: number;
    nbHeuresCM: number;
    nbHeuresTD: number;
    nbHeuresTP: number;
    ressource?: Ressource;
    createdAt: Date;
    updatedAt: Date;
  }