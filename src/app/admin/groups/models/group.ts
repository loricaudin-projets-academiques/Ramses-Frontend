import {User} from "../../../features/users/models/user";
import {Note} from "../../../features/notes/models/note";

export interface Group {
  id?: number
  name: string
  students?: User[]
  notes?: Note[]
}
