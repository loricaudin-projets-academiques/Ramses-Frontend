import {Component, OnInit} from '@angular/core';
import {Note} from "../models/note";
import {ActivatedRoute, Router} from "@angular/router";
import {NoteService} from "../services/note.service";
import {TableNoteAdminComponent} from "../../../admin/notes/components/table/table-notes-admin.component";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {AuthService} from "../../../core/services/auth.service";
import {TableNoteComponent} from "./table/table-note.component";
import {AbstractComponent} from "../../../shared/components/common-component/abstract/abstract.component";
import {FormNoteAdminComponent} from "../../../admin/notes/components/form/form-note-admin.component";
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import {FormNoteComponent} from "./form/form-note.component";
import {MenuItem} from "../../../shared/models/menu-item";
import {filter} from "rxjs";
import {UserService} from "../../users/services/user.service";
import {User} from "../../users/models/user";

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableNoteComponent,
    TemplateModalComponent,
    FormNoteComponent
  ],
  templateUrl: './notes.component.html',
  styleUrl: './notes.component.css'
})
export class NotesComponent extends AbstractComponent implements OnInit {
  id: string | null = null;
  notes: Note[] = [];
  user?: User;
  menuItempsModalAjouter: MenuItem[] = [
    {
      side:false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('notesubmit');
        if (submit) {
          submit.click();
        }
      },
    }
  ]
  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router,
    private userService: UserService
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: "home",
        link: '/'
      },
      {
        side: false,
        type: "add",
        onClick: () => {
            const btnModal = document.getElementById('btn-static-modal');
            if (btnModal) {
              btnModal.click();
            }
        }
      }
    ]
    this.titlePage = "<i class='fa-solid fa-book'></i> Mes Notes"
  }
  onCreateNote(note: Note) {
    this.notes.push(note);
    const modal = document.getElementById("static-modal");
    if (modal) {
      modal.classList.add("hidden");
    }
  }
  ngOnInit(): void {
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      const tmpId = this.route.snapshot.paramMap.get('id');
      this.loading = true;
      this.errorMessage = undefined;
      this.user = user;
      if (tmpId) {
        this.id =tmpId;
        if (!this.id || this.id === "") {
          this.id = null;
          this.router.navigate(['/notes']);
        }
      }
      this.noteService.getNotesOfTeacher(this.id).subscribe(
        notes => {
          this.notes = notes;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error => {
          this.notes = [];
          this.loading = false;
          this.errorMessage = error.error.message;
        }
      )
    });


  }
}
