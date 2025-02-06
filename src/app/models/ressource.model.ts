import { Affectation } from "./affectation.model";
import { Maquette } from "./maquette.model";
import { Planification } from "./planification.model";

export interface Ressource {
    id: number;
    code: string;
    nom: string;
    description?: string;
    heuresCM: number;
    heuresTD: number;
    heuresTP: number;
    maquetteId: number;
    maquette?: Maquette;
    affectations?: Affectation[];
    planifications?: Planification[];
    createdAt: Date;
    updatedAt: Date;
  }