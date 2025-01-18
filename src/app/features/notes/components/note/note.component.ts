import {Component, Input, OnInit} from '@angular/core';
import {ActivatedRoute, RedirectCommand, Router, RouterLink} from "@angular/router";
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
      ReactiveFormsModule,
      RouterLink
  ],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css'
})
export class NoteComponent {
    @Input() note?: Note;
    @Input() details?: boolean;
    @Input() editing?: boolean;

    constructor(private noteService: NoteService, private router: Router) {}

    // Initialize the form group with validators
    noteEditFormGroup: FormGroup = new FormGroup({
      subject: new FormControl('', [Validators.required]),
      dateStart: new FormControl('', [Validators.required]),
      dateDepot: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.maxLength(500)]),
      estDepose: new FormControl('', [Validators.required])
    });

    private DateTimeToISO(dateString: string): string {
      const date = new Date(dateString);
      return date.toISOString(); // Converts to ISO-8601 with 'Z'
    }

    ngOnInit(): void {
      if (this.note && this.editing) {
        this.noteEditFormGroup.patchValue({
          subject: this.note.subject,
          dateStart: this.note.testDateTime,
          dateDepot: this.note.depositDateTime,
          description: this.note.description,
          estDepose: this.note.isDeposited, // Initialize with isDeposited
        });
      }

      console.log(this.note?.depositDateTime);
      
    }
    

    // On form submit
    onSubmit(): void {
      if (this.noteEditFormGroup.valid && this.note) {
        const updatedNote: Note = {
          ...this.note,
          subject: this.noteEditFormGroup.value.subject,
          testDateTime: new Date(this.noteEditFormGroup.value.dateStart),
          depositDateTime: new Date(this.noteEditFormGroup.value.dateDepot),
          description: this.noteEditFormGroup.value.description,
          isDeposited: this.noteEditFormGroup.value.estDepose, // Ensure sync here
        };
    
        this.noteService.editNoteDetails(this.note.id, updatedNote).subscribe({
          next: (response) => {
            console.log('Informations changées avec succès:', response);
          },
          error: (err) => {
            console.error('Erreur en mettant à jour les données:', err);
          },
        });
      } else {
        console.error('Formulaire non valide');
      }

      this.router.navigate(["mesnotes"])
    }
    


    flipDepositCheck(): void {
      if (this.note) {
        this.note.isDeposited = !this.note.isDeposited;
        this.noteEditFormGroup.patchValue({ estDepose: this.note.isDeposited }); // juste pour etre sûr
      }
    }
    
    
    
}
