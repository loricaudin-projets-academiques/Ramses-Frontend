import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {Note} from "../../../../features/notes/models/note";
import {AdminAbstractComponent} from "../../../admin-abstract.component";
import {DatePipe} from "@angular/common";

@Component({
  selector: 'app-show-note-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    DatePipe
  ],
  templateUrl: './show-note-admin.component.html',
  styleUrl: './show-note-admin.component.css'
})
export class ShowNoteAdminComponent extends AdminAbstractComponent implements OnInit {
  id: number | null = null;
  note: Note | null = null;
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin/notes',
      },
      {
        side: false,
        type: 'delete',
        onClick: () => {
          if (this.note && confirm('Êtes-vous sûr de vouloir supprimer le notee ?')) {
            this.noteAdminService.deleteNoteById(this.note?.id).subscribe({
              next: () => this.router.navigate(['/admin/notes']),
              error: error => this.softErrorMessage = error.error.message,
            });
          }
        }
      },
      {
        side: false,
        type: 'edit',
        onClick: () => {
          if (this.note) {
            this.router.navigate(['/admin/note', this.note.id, 'edit']);
          }
        }
      }
    ]
  }

  ngOnInit() {
    const tmpId = this.activatedRoute.snapshot.paramMap.get('id');
    this.note = null;
    this.loading = true;
    this.errorMessage = undefined;
    if (tmpId) {
      this.id = parseInt(tmpId);
      if (isNaN(this.id)) {
        this.id = null;
        this.router.navigate(['/']);
      }
    }
    this.noteAdminService.getNoteById(this.id).subscribe({
      next: (note) => {
        this.note = note;
        this.loading = false;
        this.errorMessage = undefined;
      },
      error: (error) => {
        this.note = null;
        this.loading = false;
        this.errorMessage = error.error.message;
      }
    });
  }
}
