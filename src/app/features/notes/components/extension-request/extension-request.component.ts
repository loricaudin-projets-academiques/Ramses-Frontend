import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, NgClass, NgIf, NgFor } from '@angular/common';
import { AbstractComponent } from '@shared/components/common-component/abstract/abstract.component';
import { NoteService } from '../../services/note.service';
import { AuthService } from '@core/services/auth.service';
import { Note } from '../../models/note';

@Component({
  selector: 'app-extension-request',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    NgIf,
    NgClass,
    DatePipe,
    NgFor
  ],
  templateUrl: './extension-request.component.html',
  styleUrl: './extension-request.component.css'
})
export class ExtensionRequestComponent extends AbstractComponent implements OnInit {
  extensionForm: FormGroup;
  submitted = false;
  success = false;
  unsubmittedNotes: Note[] = [];
  hasNoteId = false;
  dateError = false;
  selectedNote: Note | null = null;

  constructor(
    private formBuilder: FormBuilder,
    protected router: Router,
    private noteService: NoteService,
    private authService: AuthService
  ) {
    super();
    this.titlePage = '<i class="fas fa-clock"></i> Demande d\'extension de délai';
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/notes',
      }
    ];

    this.extensionForm = this.formBuilder.group({
      noteId: ['', Validators.required],
      groupId: ['', Validators.required],
      currentDeadline: ['', Validators.required],
      requestedDeadline: ['', [Validators.required]],
      justification: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

  ngOnInit(): void {
    this.dateError = false;

    const noteId = this.router.url.split('/')[2];
    if (noteId && !isNaN(Number(noteId))) {
      this.hasNoteId = true;
      this.loading = true;
      this.noteService.getNoteDetails(Number(noteId)).subscribe({
        next: (note) => {
          if (note) {
            this.selectedNote = note;
            this.extensionForm.patchValue({
              noteId: note.id,
              groupId: note.group.id,
              currentDeadline: note.depositDateTime ? new Date(note.depositDateTime).toISOString().split('T')[0] : '',
              requestedDeadline: ''
            });
          }
          this.loading = false;
        },
        error: (error) => {
          this.authService.getNotConnectedUser(error);
          this.errorMessage = this.authService.getErrorMessage(error);
          this.loading = false;
        }
      });
    } else {
      this.loading = true;
      this.fetchUnsubmittedNotes();
    }
  }

  validateRequestedDate(): boolean {
    const currentDeadline = this.extensionForm.get('currentDeadline')?.value;
    const requestedDeadline = this.extensionForm.get('requestedDeadline')?.value;

    if (currentDeadline && requestedDeadline) {
      const currentDate = new Date(currentDeadline);
      const requestedDate = new Date(requestedDeadline);

      if (requestedDate <= currentDate) {
        this.dateError = true;
        return false;
      }
    }

    this.dateError = false;
    return true;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.extensionForm.invalid) {
      return;
    }

    if (!this.validateRequestedDate()) {
      return;
    }

    this.loading = true;

    const requestData = {
      ...this.extensionForm.value,
      comment: this.extensionForm.value.justification
    };

    this.noteService.requestExtension(requestData).subscribe({
      next: () => {
        this.success = true;
        this.loading = false;
      },
      error: (error) => {
        this.authService.getNotConnectedUser(error);
        this.errorMessage = this.authService.getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  get f() { return this.extensionForm.controls; }

  fetchUnsubmittedNotes(): void {
    this.noteService.getNotesOfTeacher(null, false).subscribe({
      next: (notes) => {
        this.unsubmittedNotes = notes.filter((note: { isDeposited: any; }) => !note.isDeposited);
        this.loading = false;
      },
      error: (error) => {
        this.authService.getNotConnectedUser(error);
        this.errorMessage = this.authService.getErrorMessage(error);
        this.loading = false;
      }
    });
  }

  onNoteSelect(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const noteId = Number(selectElement.value);

    this.dateError = false;

    if (noteId) {
      this.loading = true;
      this.noteService.getNoteDetails(noteId).subscribe({
        next: (note) => {
          if (note) {
            this.selectedNote = note;
            this.extensionForm.patchValue({
              noteId: note.id,
              groupId: note.group.id,
              currentDeadline: note.depositDateTime ? new Date(note.depositDateTime).toISOString().split('T')[0] : '',
              requestedDeadline: ''
            });
          }
          this.loading = false;
        },
        error: (error) => {
          this.authService.getNotConnectedUser(error);
          this.errorMessage = this.authService.getErrorMessage(error);
          this.loading = false;
        }
      });
    } else {
      this.extensionForm.patchValue({
        noteId: '',
        groupId: '',
        currentDeadline: '',
        requestedDeadline: ''
      });
      this.selectedNote = null;
    }
  }
}
