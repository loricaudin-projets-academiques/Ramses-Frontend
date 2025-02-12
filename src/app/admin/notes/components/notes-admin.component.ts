import {Component, OnInit} from '@angular/core';
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {AdminAbstractComponent} from "../../admin-abstract.component";
import {Note} from "../../../features/notes/models/note";
import {Field} from "../../../shared/components/common-form/models/field";
import {TableUsersAdminComponent} from "../../users/components/table/table-users.component";
import {TableNoteAdminComponent} from "../../../features/notes/components/table/table-note.component";

@Component({
  selector: 'app-notes-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    TableUsersAdminComponent,
    TableNoteAdminComponent
  ],
  templateUrl: './notes-admin.component.html',
  styleUrl: './notes-admin.component.css'
})
export class NotesAdminComponent extends AdminAbstractComponent implements OnInit {
  notes: Note[] = []
  fields: Field[] = []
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
  ngOnInit() {

  }

}
