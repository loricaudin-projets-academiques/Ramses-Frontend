import {User} from "../../users/models/user";

export interface CreateNote {
  subject: string
  groupId: number
  testDateTime: Date
  depositDateTime: Date
  description?:string
  assignedTeacherId:number;
}

