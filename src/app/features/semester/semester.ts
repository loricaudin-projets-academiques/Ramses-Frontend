import { Maquette } from "../maquette/models/maquette.model";

export interface Semester {
    id: number;
    semesterNumber: number;
    createdAt: Date;
    updatedAt: Date;
    maquettes?: Maquette[];
}
