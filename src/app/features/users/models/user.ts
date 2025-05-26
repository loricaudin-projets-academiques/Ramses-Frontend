import { Group } from '../../groups/models/group';
import { Role } from './role';

export interface User {
  id: string;
  casId: string;
  firstName: string;
  lastName: string;
  dateBorn?: Date;
  email: string;
  role: Role[];
  createdAt: Date;
  updatedAt: Date;
  resourceCode?: number;
  group?: Group;
  secondGroup?: Group;
  status?: string;
  profileDescription: string;
}
