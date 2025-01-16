import {User} from "./user";

export interface Note {
  id: number
  subject: string
  testDateTime: Date
  depositDateTime: Date
  linkTomuss?:string
  isDeposited: boolean
  description?:string
  assignedTeacher:User
}
