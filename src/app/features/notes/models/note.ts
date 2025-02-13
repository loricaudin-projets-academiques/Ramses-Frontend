import {User} from "../../users/models/user";
import {Group} from "../../groups/models/group";
import {ResourceApogee} from "../../groups/models/resourceApogee";

export interface Note {
  id: number
  subject: ResourceApogee
  testDateTime: Date
  depositDateTime: Date
  linkTomuss?:string
  isDeposited: boolean
  description?:string
  assignedTeacher:User
  group:Group
}
