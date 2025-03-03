import { Maquette } from "../../maquette/models/maquette.model";
import { Planification } from "../../planification/models/planification.model";
import { Affectation } from "../../affectation/models/affectation.model";
import { User } from "../../users/models/user";


export interface Ressource {
    id: number;
    code: string;
    nom: string;
    description?: string;
    heuresCM: number;
    heuresTD: number;
    heuresTP: number;
    maquetteId: number;
    teacherId? : number;
    maquette?: Maquette;
    teacher?: User;
    affectations?: Affectation[];
    planifications?: Planification[];
    createdAt: Date;
    updatedAt: Date;
  }