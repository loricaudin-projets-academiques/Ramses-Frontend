import {Role} from "./role";

export interface User {
  id: number,
  casId: string,
  lastName: string,
  firstName: string,
  email: string,
  role: Role,
  createdAt: Date,
  updatedAt: Date,
  groupe?: null
}
