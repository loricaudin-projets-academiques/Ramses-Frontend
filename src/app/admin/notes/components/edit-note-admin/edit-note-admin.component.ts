import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../../features/users/models/user';
import { UserService } from '../../../../features/users/services/user.service';
import { CommonComponentComponent } from '../../../../shared/components/common-component/common-component.component';
import { CommonFormComponent } from '../../../../shared/components/common-form/common-form.component';
import { Field } from '../../../../shared/components/common-form/models/field';
import { InputType } from '../../../../shared/components/common-form/models/TypeInput';
import { MenuItem } from '../../../../shared/models/menu-item';
import { AdminService } from '../../../admin.service';
import { UserAdminService } from '../../../users/services/user-admin.service';
import { Option } from '../../../../shared/components/common-form/models/option';
import { Note } from '../../../../features/notes/models/note';
import { NoteAdminService } from '../../services/note-admin.service';

@Component({
  selector: 'app-edit-note-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
  ],
  templateUrl: './edit-note-admin.component.html',
  styleUrl: './edit-note-admin.component.css'
})
export class EditNoteAdminComponent implements OnInit {
  loading: boolean = false;
  user: User | undefined;
  note: Note | undefined
  errorMessage: string | undefined;
  id: number | null = null;
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  fields:Field[] = []
  menuItems: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('usersubmit');
        if (submit) {
          submit.click();
        }
      }
    },
    {
      side: false,
      type: 'delete',
      onClick: () => {
        if (this.note && confirm('Êtes-vous sûr de vouloir supprimer cette note ?') && this.id) {

          this.noteAdminService.deleteNoteById(this.id).subscribe(
            (note: Note) => {
              this.router.navigate(['/admin/notes']);
            }
          )

        }

      }
    }
  ]
  constructor(
    private userAdminService: UserAdminService,
    private userService: UserService,
    private adminService: AdminService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private noteAdminService: NoteAdminService,
    private router: Router,
  ) {
  }
  onInputChange(event: {
    form: FormGroup,
    input: HTMLInputElement,
  }) {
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
  onSubmit(form: FormGroup) {
    if (form.valid && this.note && this.id) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^note-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      const createNoteTable = {
        assignedTeacherId: Number(cleanedValues["assignedTeacher"]),
        groupId: Number(cleanedValues["assignedGroup"]),
        isDeposited: cleanedValues["depot"],
        subject: cleanedValues["module"],
        testDateTime: new Date(cleanedValues["dateStart"]),
        depositDateTime: new Date(cleanedValues["dateEnd"]),
        description: cleanedValues["description"]
      }
      this.noteAdminService.updateNoteById(this.note.id, createNoteTable).subscribe((note) => {
        console.log("Success modifying a note");
        this.router.navigate(['/admin/note', note.id, 'show'])
        console.log(note);

      }, error => {
        console.log(error);

      })

    }

  }
  ngOnInit(): void {
    this.loading = true;
    this.id = null;
    this.user = undefined;
    this.errorMessage = undefined;

    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      const userId = this.route.snapshot.paramMap.get('id');
      if (userId) {
        this.id = parseInt(userId);
        if (isNaN(this.id)) {
          this.id = null;
          this.errorMessage = 'Mauvais ID';
          this.loading = false;
        }
      }
      if (this.id) {
        const noteObservable = this.noteAdminService.getNoteById(this.id)
        noteObservable.subscribe((note: Note) => {
          this.note = note
        })
      }
      const usersObservable = this.userAdminService.getAllUsers()
      usersObservable.subscribe(async (users: User[]) => {

        this.optionsGroup = await this.adminService.getGroupOptions();

        console.log(this.note?.testDateTime);
        if (this.note) {
        this.fields.push(
          {
            name: "note-module",
            type: InputType.Text,
            label: "Identifiant du module",
            required: true,
            default: this.note?.subject,
            detectChanges: false,
          },
          {
            name: "note-description",
            type: InputType.Text,
            label: "Description",
            required: true,
            default: this.note?.description,
            detectChanges: false,
          },
          {
            name: "note-dateStart",
            type: InputType.Date,
            label: "Date de l'évaluation",
            required: true,
            default: new Date(this.note.testDateTime).toISOString().split('T')[0], // Hack; TS est confus sur le type a cause de la conversion auto date <-> string
            detectChanges: false,
          },

          {
            name: "note-dateEnd",
            type: InputType.Date,
            label: "Date limite de dépot",
            required: true,
            default: new Date(this.note.depositDateTime).toISOString().split('T')[0], // Hack; TS est confus sur le type a cause de la conversion auto date <-> string
            detectChanges: false,
          },

          {
            name: "note-depot",
            type: InputType.Checkbox,
            label: "Note déposée?",
            required: false,
            default: this.note.isDeposited,
            detectChanges: false,
          },

          {
            name: "note-assignedTeacher",
            type: InputType.Select,
            label: "Professeur assigné",
            required: true,
            default: this.note?.assignedTeacher.id,
            options: users.filter((user) => user.role === 'TEACHER').map(user => ({name: `${user.firstName} ${user.lastName}`, id: user.id} as Option)),
            detectChanges: false,
          },

          {
            name: "note-assignedGroup",
            type: InputType.Select,
            label: "Groupe",
            required: true,
            default: this.note.groupId,
            options: this.optionsGroup as Option[],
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

        )
        }
      })


      const userObservable = this.userAdminService.getUserById(this.id);
      if (userObservable) {
        userObservable.subscribe(
          async (user: User) => {
            this.user = user;
            this.optionsRole = this.adminService.getRoleOptions();
            this.optionsGroup = await this.adminService.getGroupOptions();
            this.optionsSecondRole = await this.adminService.getSecondRoleOptions();
            this.loading = false;
            this.errorMessage = undefined;
          },
          (error: any) => {
            const notConnected = this.authService.getNotConnectedUser(error);
            if (notConnected) {
              notConnected.subscribe(user => {
                this.userService.setCurrentUser(user);
                window.location.reload();
              })
            } else {
              this.errorMessage = error.message;
              this.loading = false;
              console.error('Erreur lors du chargement du group:', error);
            }
          }
        )
      }
    });
  }
}
