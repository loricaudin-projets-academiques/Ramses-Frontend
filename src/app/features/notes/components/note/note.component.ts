import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RedirectCommand, Router, RouterLink } from '@angular/router';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note';
import { DatePipe, NgClass, NgIf, TitleCasePipe } from '@angular/common';
import { Role } from '../../../users/models/role';
import { FormControl, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { UserService } from '../../../users/services/user.service';
import { RoleService } from '../../../users/services/roles.service';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-note',
  standalone: true,
  imports: [
    DatePipe,
    TitleCasePipe,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    NgClass,
    NgIf,
  ],
  templateUrl: './note.component.html',
  styleUrl: './note.component.css',
})
export class NoteComponent implements OnInit {
  @Input() note?: Note;
  @Input() details?: boolean;
  @Input() editing: boolean = false;

  depositDateError: boolean = false;
  testDateDeadlineError: boolean = false;
  depositDateDeadlineError: boolean = false;
  isTeacherOrAdmin: boolean = false;

  constructor(
    private noteService: NoteService,
    private router: Router,
    private authService: AuthService,
    private userService: UserService,
    private roleService: RoleService
  ) {
  }

  // Initialize the form group with validators
  noteEditFormGroup: FormGroup = new FormGroup({
    subject: new FormControl('', [Validators.required]),
    dateStart: new FormControl('', [Validators.required]),
    dateDepot: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.maxLength(500)]),
    estDepose: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.initForm();
    this.checkUserRole();
  }

  checkUserRole(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null),
      switchMap(user => this.roleService.getAllRolesByUserId(user.id))
    ).subscribe(roles => {
      this.isTeacherOrAdmin = roles.some(role => role.name === "Professeur" || role.name === "Admin");
    });
  }

  initForm(): void {
    if (this.note && this.editing) {
      // Format dates as YYYY-MM-DD for input[type="date"]
      const testDate = this.note.testDateTime ? new Date(this.note.testDateTime).toISOString().split('T')[0] : '';
      const depositDate = this.note.depositDateTime ? new Date(this.note.depositDateTime).toISOString().split('T')[0] : '';

      this.noteEditFormGroup.patchValue({
        subject: this.note.subject.label,
        dateStart: testDate,
        dateDepot: depositDate,
        description: this.note.description,
        estDepose: this.note.isDeposited,
      });
    }
  }

  toggleEditing(): void {
    this.editing = !this.editing;
    if (this.editing) {
      this.initForm();
    }
  }


  onSubmit(): void {
    this.validateDates();

    if (this.noteEditFormGroup.valid && this.note && !this.testDateDeadlineError) {
      const updatedNote: Note = {
        ...this.note,
        testDateTime: new Date(this.noteEditFormGroup.value.dateStart),
        // We don't update depositDateTime since it's not modifiable
        description: this.noteEditFormGroup.value.description,
        isDeposited: this.noteEditFormGroup.value.estDepose,
      };

      this.noteService.editNoteDetails(String(this.note.id), updatedNote).subscribe({
        next: (response) => {
          console.log('Informations changées avec succès:', response);
          // Update the note with the response data
          this.note = response;
          // Toggle editing state back to false
          this.editing = false;
        },
        error: (err) => {
          console.error('Erreur en mettant à jour les données:', err);
        },
      });
    } else {
      if (this.depositDateError) {
        console.error('La date de dépôt ne peut pas être antérieure à la date du contrôle');
      } else if (this.testDateDeadlineError) {
        console.error('La date du test ne peut pas être après la date limite de rendu des notes');
      } else if (this.depositDateDeadlineError) {
        console.error('La date de dépôt ne peut pas être après la date limite de rendu des notes');
      } else {
        console.error('Formulaire non valide');
      }
    }
  }


  flipDepositCheck(): void {
    if (this.note) {
      this.note.isDeposited = !this.note.isDeposited;
      this.noteEditFormGroup.patchValue({ estDepose: this.note.isDeposited }); // juste pour etre sûr
    }
  }

  validateDates(): void {
    const testDateValue = this.noteEditFormGroup.get('dateStart')?.value;

    // Reset only test date validation error
    this.testDateDeadlineError = false;

    // We no longer validate deposit dates since they're not modifiable
    this.depositDateError = false;
    this.depositDateDeadlineError = false;

    if (testDateValue && this.note?.group?.notesDeadline) {
      const testDate = new Date(testDateValue);
      const deadlineDate = new Date(this.note.group.notesDeadline);

      testDate.setHours(0, 0, 0, 0);
      deadlineDate.setHours(0, 0, 0, 0);

      // Check if test date is after deadline
      if (testDate > deadlineDate) {
        this.testDateDeadlineError = true;
      }
    }
  }

  onDateChange(): void {
    const testDateValue = this.noteEditFormGroup.get('dateStart')?.value;

    // We no longer update deposit date when test date changes
    // Only validate the test date
    this.validateDates();
  }


}
