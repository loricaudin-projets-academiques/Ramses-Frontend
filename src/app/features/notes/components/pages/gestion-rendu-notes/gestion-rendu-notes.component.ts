import { Component } from '@angular/core';
import { RenduNotesService } from '../../../services/rendu-notes/rendu-notes.service';
import { RenduNoteModel } from '../../../models/rendu-note.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-gestion-rendu-notes',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './gestion-rendu-notes.component.html',
  styleUrl: './gestion-rendu-notes.component.css'
})
export class GestionRenduNotesComponent {

  notes: RenduNoteModel[] = []

  constructor(private renduNoteService: RenduNotesService) {
    this.notes = this.renduNoteService.listeNotes
  }

  getNotes(): RenduNoteModel[] {
    return this.renduNoteService.listeNotes
  }
}
