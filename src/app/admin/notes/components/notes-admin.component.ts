import { Component, OnInit } from "@angular/core";
import { CommonComponentComponent } from "../../../shared/components/common-component/common-component.component";
import { CommonFormComponent } from "../../../shared/components/common-form/common-form.component";
import { CsvInputComponent } from "../../../shared/components/csv-input/csv-input.component";
import { TemplateModalComponent } from "../../../shared/components/template-modal/template-modal.component";
import { TableUsersAdminComponent } from "../../users/components/table/table-users.component";
import { FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { ParseResult } from "papaparse";
import { filter } from "rxjs";
import { AuthService } from "../../../core/services/auth.service";
import { Role } from "../../../features/users/models/role";
import { User } from "../../../features/users/models/user";
import { UserService } from "../../../features/users/services/user.service";
import { Field } from "../../../shared/components/common-form/models/field";
import { InputType } from "../../../shared/components/common-form/models/TypeInput";
import { MenuItem } from "../../../shared/models/menu-item";
import { AdminService } from "../../admin.service";
import { UserAdminService } from "../../users/services/user-admin.service";
import { Option } from "../../../shared/components/common-form/models/option";
import { TableNoteAdminComponent } from "../../../features/notes/components/table/table-note.component";
import { Note } from "../../../features/notes/models/note";
import { NoteAdminService } from "../services/note-admin.service";
import { CreateNote } from "../../../features/notes/models/createNote";


@Component({
  selector: 'app-notes-admin',
  standalone: true,
  imports: [
     CommonComponentComponent,
     CommonFormComponent,
     TableUsersAdminComponent,
     CsvInputComponent,
     TemplateModalComponent,
     TableNoteAdminComponent
   ],
  templateUrl: './notes-admin.component.html',
  styleUrl: './notes-admin.component.css'
})
export class NotesAdminComponent implements OnInit{
  loading = false;
  notes: Note[] = [];
  softLoading = false;
  errorMessage: string | undefined;
  successMessage: string | undefined;
  users: User[] = [];
  optionsProf: Option[] = [];
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  fields:Field[] = [
    {
      name: "note-module",
      type: InputType.Text,
      label: "Identifiant du module",
      required: true,
      default: "",
      detectChanges: false,
    },
    {
      name: "note-description",
      type: InputType.Text,
      label: "Description",
      required: true,
      default: "",
      detectChanges: false,
    },
    {
      name: "note-dateStart",
      type: InputType.Date,
      label: "Date de l'évaluation",
      required: true,
      default: "",
      detectChanges: false,
    },

    {
      name: "note-dateEnd",
      type: InputType.Date,
      label: "Date limite de dépot",
      required: true,
      default: "",
      detectChanges: false,
    },

    {
      name: "note-assignedTeacher",
      type: InputType.Select,
      label: "Professeur assigné",
      required: true,
      default: "",
      options: [],
      detectChanges: false,
    },

    {
      name: "note-assignedGroup",
      type: InputType.Select,
      label: "Groupe",
      required: true,
      default: "",
      options: [],
      detectChanges: false,
    },

    {
      name: "note-semestre",
      type: InputType.Select,
      label: "Semestre",
      required: true,
      default: "",
      options: [
        {name: "Automne", id: "Automne"},
        {name: "Printemps", id: "Printemps"},
      ],
      detectChanges: false,
    },

  ]
  menuItems: MenuItem[] = [
    {
      side: false,
      type: 'back',
      link: '/admin',
    },
  ]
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
  constructor(
    private userService: UserService,
    private userAdminService: UserAdminService,
    private authService: AuthService,
    private adminService: AdminService,
    private noteAdminService: NoteAdminService,
    private router: Router,
  ) {
  }

  onChangeSoftLoading(loading: any) {
    this.softLoading = loading;
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^note-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      const createNoteData: CreateNote = {
        subject: cleanedValues["module"],
        testDateTime: new Date(cleanedValues["dateStart"]),
        depositDateTime: new Date(cleanedValues["dateEnd"]),
        assignedTeacherId: Number(cleanedValues["assignedTeacher"]),
        description: cleanedValues["description"],
        groupId: Number(cleanedValues["assignedGroup"])
      }

      this.noteAdminService.createNote(createNoteData, cleanedValues["semestre"]).subscribe(note => {
        this.loading = false;
        this.errorMessage = undefined;
        this.router.navigate(['/admin']) // TODO - Renvoyer sur la note nouvellement crée

      })

      /*
      this.userAdminService.createUser(cleanedValues).subscribe(
        user => {
          this.loading = false;
          this.errorMessage = undefined;
          this.router.navigate(['/admin/user', user.id, 'show'])
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de l\'ajout d\'un user : ', error);

        }
      );*/
    } else {
      this.errorMessage = 'Formulaire invalide';
    }

  }
// PAS BESOIN DU CSV POUR LE MOMENT; INUTILISE
/*
  onInputCsv(result: ParseResult<unknown>) {
    this.loading = true;
    this.errorMessage = undefined;
    this.successMessage = undefined;
    this.userAdminService.createUsersCsv(result.data).subscribe(
      res => {
        this.loading = false;
        this.successMessage = `Ajout de ${res.count} utilisateurs.`;
        this.errorMessage = undefined;
      },
      error => {
        this.loading = false;
        this.errorMessage = error.error.message;
        this.successMessage = undefined;
      }
    )
  }
*/
// INUTILISE POUR LES NOTES

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {

    const {form, input} = event
    switch (input.id) {
      case "user-role":
        { this.fields[5].options = this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(input.value.toLowerCase()));
        const inputSecondRole = document.getElementById('user-secondRoleId') as HTMLInputElement;
        inputSecondRole.value = ''
        inputSecondRole.defaultValue = '';
        form.value['user-secondRoleId'] = '';
        break; }
      default:
        break;
    }

  }


  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      this.optionsRole = this.adminService.getRoleOptions();
      this.optionsGroup = await this.adminService.getGroupOptions();
      this.optionsSecondRole = await this.adminService.getSecondRoleOptions();

      this.noteAdminService.getAllNotes().subscribe(notes => {
        this.notes = notes;
        this.loading = false;
        this.errorMessage = undefined;
      })

      this.userAdminService.getAllUsers().subscribe(
        users => {
          this.users = users;
          this.loading = false;
          this.errorMessage = undefined;

          // Champ selection profs
          this.fields[4].options = this.users.filter((user) => user.role === 'TEACHER').map(user => ({name: `${user.firstName} ${user.lastName}`, id: user.id} as Option));

          // Champ selection groupe
          this.fields[5].options = this.optionsGroup;

        },
        error => {
          const notConnected = this.authService.getNotConnectedUser(error);
          if (notConnected) {
            notConnected.subscribe(user => {
              this.userService.setCurrentUser(user);
              window.location.reload();
            })
          } else {
            this.users = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des groupes:', error);
          }
        },
      )

    });
  }

}
