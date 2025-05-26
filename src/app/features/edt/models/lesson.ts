import { Group } from 'app/features/groups/models/group';
import { User } from 'app/features/users/models/user';
import { Room } from './room';

export interface Lesson {
  id?: number;
  courseName: string;
  startTime: Date;
  endTime: Date;
  roomId?: number;
  teacherId?: number;
  groupId?: number;
  courseId?: number;
  codeSchedule: string;
  isActual?: boolean;
  teacher?: User;
  group?: Group;
  room?: Room;
  classroom?: string;
}
