import { Maquette } from "../maquette/models/maquette.model";

export interface Year {
    id: number;
    startYear: Date;
    endYear: Date;
    createdAt: Date;
    updatedAt: Date;
    maquettes?: Maquette[];
  }