import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/note.service";
import {Note} from "../../models/note";
import {DatePipe, TitleCasePipe} from "@angular/common";
import { Role } from '../../../users/models/role';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [
      DatePipe,
      TitleCasePipe,
      FormsModule
  ],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css'
})
export class NoteComponent {
    @Input() note?: Note;
    @Input() details?: boolean;
    @Input() editing?: boolean;

    constructor(private noteService: NoteService) {}
    
    onSubmit() {
      if (this.editing && this.note) {

        this.noteService.editNoteDetails(this.note.id, this.note).subscribe({
          next: (response) => {
            console.log('Note updated successfully:', response);
          },
          error: (err) => {
            console.error('Error updating note:', err);
          },
        });
      }
    }
    
}
