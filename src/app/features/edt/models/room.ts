export enum RoomType {
  CLASSROOM = 'CLASSROOM', // Salle de classe standard
  COMPUTER_LAB = 'COMPUTER_LAB', // Salle informatique
  EXAM_ROOM = 'EXAM_ROOM', // Salle d'examen ou DS
  AUDITORIUM = 'AUDITORIUM', // Amphithéâtre ou grande salle
}

export interface Room {
  id: number
  name: string;
  type: string;
  resourceId: number;
}
