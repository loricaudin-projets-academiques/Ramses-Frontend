import {User} from "../../users/models/user";
import {Note} from "../../notes/models/note";
import {Semester} from "./semester";

export interface Group {
  id?: number
  name: string,
  semester: Semester,
  students?: User[]
  notes?: Note[]
}
