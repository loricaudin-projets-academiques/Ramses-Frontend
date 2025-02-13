import { Maquette } from "../../maquette/models/maquette.model";
import { Planification } from "../../planification/models/planification.model";
import { Affectation } from "../../affectation/models/affectation.model";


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