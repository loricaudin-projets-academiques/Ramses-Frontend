import {User} from "../../../users/models/user";
import {Note} from "../../../notes/models/note";

export interface Group {
  id?: number
  name: string
  students?: User[]
  notes?: Note[]
}
