import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {AdminAbstractComponent} from "../../admin-abstract.component";
import {Note} from "../../../features/notes/models/note";
import {TableNoteAdminComponent} from "../../../features/notes/components/table/table-note.component";
import {filter} from "rxjs";
import {MenuItem} from "../../../shared/models/menu-item";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import {FormNoteAdminComponent} from "./form/form-note-admin.component";

@Component({
  selector: 'app-notes-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableNoteAdminComponent,
    TemplateModalComponent,
    FormNoteAdminComponent
  ],
  templateUrl: './notes-admin.component.html',
  styleUrl: './notes-admin.component.css'
})
export class NotesAdminComponent extends AdminAbstractComponent implements OnInit {
  notes: Note[] = []
  menuItempsModalAjouter: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('usersubmit');
        if (submit) {
          submit.click();
        }
      },
    }
  ]
  constructor() {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin',
      },
    ]
  }
  onCreateNote(note: any) {
    this.notes.push(note);
    const modal = document.getElementById("static-modal");
    if (modal) {
      modal.classList.add("hidden");
    }
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      this.noteAdminService.getAllNotes().subscribe({
        next: notes => {
          this.notes = notes;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: error => {
          this.notes = [];
          this.errorMessage = error.error.message;
          this.loading = false;
        }
      });
    })
  }

}
