import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { TemplateTableComponent } from '../../../../shared/components/template-table/template-table.component';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { Note } from '../../../../features/notes/models/note';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import {NoteAdminService} from "../../services/note-admin.service";
import {
  AbstractTableNoteComponent
} from "../../../../features/notes/components/abstract-table/abstract-table-note.component";

@Component({
  selector: 'app-table-notes-admin',
  standalone: true,
  imports: [
    CommonModule,
    TemplateTableComponent,
    DatePipe,
    RouterLink
  ],
  templateUrl: './table-note.component.html',
  styleUrl: './table-note.component.css'
})
export class TableNoteAdminComponent extends AbstractTableNoteComponent {
  constructor(
    private noteAdminService: NoteAdminService,
  ) {
    super();
  }
  deleteNote(id:number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer la note ?')) {
      this.errorMessage.emit(undefined);
      this.changeLoading.emit(true);
      this.noteAdminService.deleteNoteById(id).subscribe({
        next: note => {
          const index = this.notes.findIndex(noteFind => {
            return noteFind.id === note.id;
          })
          if (index > -1) {
            this.notes.splice(index, 1);
            this.successMessage.emit(`Note ${note.subject.label} de ${note?.assignedTeacher?.casId} pour ${note?.group?.name} supprimé`);
          } else {
            this.errorMessage.emit('Note introuvable dans le tableau')
          }
          this.changeLoading.emit(false);
        },
        error: (error) => {
          this.errorMessage.emit(error.error.message);
          this.changeLoading.emit(false);
        }
      });
    }
  }
}
