import { User } from 'app/features/users/models/user';
import { Lesson } from './lesson';

export enum TicketType {
  MOVE = 'MOVE',
  CHANGE = 'CHANGE',
  DELETE = 'DELETE',
}

export enum TicketStatus {
  refused = 'refused',
  validated = 'validated',
  pending = 'pending',
}

export interface Ticket {
  id?: number;
  type: TicketType;
  old_lesson_id: number;
  new_lesson_id?: number;
  description: string;
  user_id: number;
  status?: TicketStatus;
  created_date?: Date | string;
  updated_date?: Date | string;
  created_by_user_id: number;
  updated_by_user_id?: number | null;
  old_lesson?: Lesson;
  new_lesson?: Lesson;
  user?: User;
}
