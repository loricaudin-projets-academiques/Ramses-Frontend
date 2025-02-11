import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'replaceRoomType',
  standalone: true
})
export class ReplaceRoomTypePipe implements PipeTransform {
  transform(value: 'CLASSROOM' | 'COMPUTER_LAB' | 'LABORATORY' | 'EXAM_ROOM' | 'AUDITORIUM'): string {
    const roomTypeMap = {
      CLASSROOM: 'Salle de Classe',
      COMPUTER_LAB: 'Salle Informatique',
      LABORATORY: 'Laboratoire',
      EXAM_ROOM: 'Salle de DS',
      AUDITORIUM: 'Amphithéâtre'
    };

    return roomTypeMap[value] || 'Type inconnu';
  }
}
