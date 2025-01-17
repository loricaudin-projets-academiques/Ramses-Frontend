import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../../services/note.service";
import {Note} from "../../models/note";
import {DatePipe, TitleCasePipe} from "@angular/common";
import { Role } from '../../../users/models/role';
import { FormControl, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [
      DatePipe,
      TitleCasePipe,
      FormsModule,
      ReactiveFormsModule
  ],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css'
})
export class NoteComponent {
    @Input() note?: Note;
    @Input() details?: boolean;
    @Input() editing?: boolean;

    constructor(private noteService: NoteService) {}

    // Initialize the form group with validators
    noteEditFormGroup: FormGroup = new FormGroup({
      subject: new FormControl('', [Validators.required]),
      dateStart: new FormControl('', [Validators.required]),
      dateDepot: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.maxLength(500)]),
    });

    ngOnInit(): void {
      // Populate the form with existing note data
      if (this.note && this.editing) {
        this.noteEditFormGroup.patchValue({
          subject: this.note.subject,
          dateStart: this.note.testDateTime,
          dateDepot: this.note.depositDateTime,
          description: this.note.description
        });
      }
    }

    // On form submit
    onSubmit() {
      if (this.noteEditFormGroup.valid && this.note) {
        const updatedNote = {
          ...this.note,  // Retain existing note data
          ...this.noteEditFormGroup.value,  // Overwrite with form values
        };

        this.noteService.editNoteDetails(this.note.id, updatedNote).subscribe({
          next: (response) => {
            console.log('Note updated successfully:', response);
          },
          error: (err) => {
            console.error('Error updating note:', err);
          },
        });
      } else {
        console.error('Form is not valid');
      }
    }
    
}
