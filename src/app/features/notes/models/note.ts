import {User} from "../../users/models/user";
import {Group} from "../../groups/models/group";

export interface Note {
  id: number
  subject: string
  testDateTime: Date
  depositDateTime: Date
  linkTomuss?:string
  isDeposited: boolean
  description?:string
  assignedTeacher:User
  group:Group
}
