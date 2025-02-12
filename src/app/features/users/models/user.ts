import {Role} from "./role";
import {Group} from "../../groups/models/group";

export interface User {
  id: number,
  casId: string,
  lastName: string,
  firstName: string,
  email: string,
  role: Role,
  createdAt: Date,
  updatedAt: Date,
  group?: Group
}
