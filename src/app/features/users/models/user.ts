import { Group } from '../../groups/models/group';
import { SecondRole } from '../../second-role/models/second-role';
import { Role } from './role';

export interface User {
  id: string;
  casId: string;
  lastName: string;
  firstName: string;
  email: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
  secondRole?: SecondRole;
  group?: Group;
  dateBorn?: Date;
  status?: string;
  resourceCode?:number;
  profileDescription: string;
}
