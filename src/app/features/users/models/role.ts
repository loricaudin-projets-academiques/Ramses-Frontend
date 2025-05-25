import { Access } from "./access";
import { User } from "./user";

export interface Role {
  id: number,
  name: string,
  user: User[],
  access: Access[]
}
