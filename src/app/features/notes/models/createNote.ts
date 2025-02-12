export interface CreateNote {
  subject: string
  testDateTime: Date
  depositDateTime: Date
  description?: string
  assignedTeacherId:number
  groupId: number
}