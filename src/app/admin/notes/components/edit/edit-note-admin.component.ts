import {Component, OnInit} from '@angular/core';
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {Note} from "../../../../features/notes/models/note";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {FormNoteAdminComponent} from "../form/form-note-admin.component";

@Component({
  selector: 'app-edit-note-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    FormNoteAdminComponent,
  ],
  templateUrl: './edit-note-admin.component.html',
  styleUrl: './edit-note-admin.component.css'
})
export class EditNoteAdminComponent extends AdminAbstractComponent implements OnInit {
  note: Note | undefined;
  id: number | null = null;
  constructor() {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'save',
        onClick: () => {
          const submit = document.getElementById('notesubmit');
          if (submit) {
            submit.click();
          }
        }
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (this.note && confirm('Êtes-vous sûr de vouloir supprimer la note ?')) {
            this.softLoading = true;
            this.groupAdminService.deleteGroupeById(this.note.id).subscribe({
              next: () => this.router.navigate(['/admin/notes']),
              error: (error) => {
                this.softErrorMessage = error.error.message;
                this.softLoading = false;
              }
            });
          }
        }
      }
    ]
  }

  onUpdateNote(note: any): void {
    this.router.navigate(['/admin/note', note.id, 'show']);
  }

  ngOnInit() {
    this.loading = true;
    this.id = null;
    this.note = undefined;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      // this.adminService.checkPermissions(user);
      const noteId = this.activatedRoute.snapshot.paramMap.get('id');
      if (noteId) {
        this.id = parseInt(noteId);
        if (isNaN(this.id)) {
          this.id = null;
          this.errorMessage = 'Mauvais ID';
          this.loading = false;
        }
      }
      const noteObservable = this.noteAdminService.getNoteById(this.id);
      if (noteObservable) {
        noteObservable.subscribe({
          next: (note) => {
            this.note = note;
            this.loading = false;
            this.errorMessage = undefined;

          },
          error: (error) => {
            this.errorMessage = error.error.message;
            this.loading = false;
          }
        });
      }
    });
  }
}
