import {User} from "../../users/models/user";

export interface Note {
  id: number
  groupId?: number
  subject: string
  testDateTime: Date
  depositDateTime: Date
  linkTomuss?:string
  isDeposited: boolean
  description?:string
  assignedTeacher:User
}
