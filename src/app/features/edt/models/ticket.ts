import { Lesson } from "./lesson";

export enum TicketType{
    MOVE, 
    CHANGE,
    DELETE
}

export interface Ticket {
  description?: string,
  author ?: string,
  type: TicketType
  lesson_before: Lesson
  lesson_after?: Lesson
}
