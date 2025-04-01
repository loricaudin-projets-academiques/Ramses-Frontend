import { Group } from "app/features/groups/models/group";

export interface Lesson {
  name: string,
  teacher?: string,
  group : Group,
  classroom?: string ,
  hour_start: Date,
  hour_end: Date
}
