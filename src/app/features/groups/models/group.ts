import {User} from "../../users/models/user";
import {Note} from "../../notes/models/note";
import {Semester} from "./semester";
import {ResourceApogee} from "./resourceApogee";

export interface Group {
  id?: number
  name: string,
  semester: Semester,
  resourceCode?: number,
  students?: User[]
  notes?: Note[]
  resourceModules?: ResourceApogee[]
  notesDeadline?: string
}
