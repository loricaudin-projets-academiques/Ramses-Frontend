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
  loading: boolean = false;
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
    private router: Router,
  ) {
  }

  onChangeSoftLoading(loading: boolean) {
    this.softLoading = loading;
  }
  onSubmit(form: FormGroup) {
    console.log(form)
    /*
    if (form.valid) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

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
      );
    } else {
      this.errorMessage = 'Formulaire invalide';
    }
      */
  }

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    /*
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
        */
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
      /*
      this.fields.push(
        {
          name: "note-teacherId",
          type: InputType.Select,
          label: "Professeur en charge du dépot",
          required: true,
          default: Role.STUDENT,
          options: this.optionsProf,
          detectChanges: true,
        },
        // {
        //   name: "user-secondRoleId",
        //   type: InputType.Select,
        //   label: "Deuxième rôle",
        //   required: false,
        //   default: "",
        //   options: this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(Role.STUDENT.toLowerCase())),
        //   detectChanges: false,
        // },
        {
          name: "note-groupId",
          type: InputType.Select,
          label: "Groupe",
          required: false,
          default: "",
          options: this.optionsGroup,
          detectChanges: false,
        },
      )
        */
      this.userAdminService.getAllUsers().subscribe(
        users => {
          this.users = users;
          this.loading = false;
          this.errorMessage = undefined;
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

