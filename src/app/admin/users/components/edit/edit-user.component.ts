import {Component, OnInit} from '@angular/core';
import {User} from "../../../../features/users/models/user";
import {filter} from "rxjs";
import {UserService} from "../../../../features/users/services/user.service";
import {AdminService} from "../../../admin.service";
import {ActivatedRoute, Router} from "@angular/router";
import {UserAdminService} from "../../services/user-admin.service";
import {AuthService} from "../../../../core/services/auth.service";
import {CommonComponentComponent} from "../../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {Field} from "../../../../shared/components/common-form/models/field";
import {FormGroup} from "@angular/forms";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {MenuItem} from "../../../../shared/models/menu-item";
import {Option} from "../../../../shared/components/common-form/models/option";
import {Role} from "../../../../features/users/models/role";

@Component({
  selector: 'app-edit-user-admin',
  standalone: true,
  imports: [
    CommonComponentComponent,
    CommonFormComponent,
  ],
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.css'
})
export class EditUserAdminComponent implements OnInit {
  loading: boolean = false;
  user: User | undefined;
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
        if (this.user && confirm('Êtes-vous sûr de vouloir supprimer l\'utilisateur ?')) {
          this.userAdminService.deleteUserById(this.user?.id).subscribe(
            (user: User) => {
              this.router.navigate(['/admin/users']);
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
        this.fields[5].options = this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(input.value.toLowerCase()));
        const inputSecondRole = document.getElementById('user-secondRoleId') as HTMLInputElement;
        inputSecondRole.value = ''
        inputSecondRole.defaultValue = '';
        form.value['user-secondRoleId'] = '';
        break;
      default:
        break;
    }
  }
  onSubmit(form: FormGroup) {
    if (form.valid && this.user && this.user.id) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      this.userAdminService.updateUserById(this.user?.id, cleanedValues).subscribe(
        user => {
          this.router.navigate(['/admin/user', user.id, 'show'])
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de l\'ajout d\'un user : ', error);

        }
      );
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
      const userObservable = this.userAdminService.getUserById(this.id);
      if (userObservable) {
        userObservable.subscribe(
          async (user: User) => {
            this.user = user;
            this.optionsRole = this.adminService.getRoleOptions();
            this.optionsGroup = await this.adminService.getGroupOptions();
            this.optionsSecondRole = await this.adminService.getSecondRoleOptions();
            this.fields.push(
              {
                name: "user-casId",
                type: InputType.Text,
                label: "Identifiant Universitaire",
                required: true,
                default: user.casId,
                detectChanges: false,
              },
              {
                name: "user-lastName",
                type: InputType.Text,
                label: "Nom de famille",
                required: true,
                default: user.lastName,
                detectChanges: false,
              },
              {
                name: "user-firstName",
                type: InputType.Text,
                label: "Prénom",
                required: true,
                default: user.firstName,
                detectChanges: false,
              },
              {
                name: "user-email",
                type: InputType.Text,
                label: "E-Mail",
                required: true,
                default: user.email,
                detectChanges: false,
              },
              {
                name: "user-role",
                type: InputType.Select,
                label: "Role",
                required: true,
                default: user.role,
                options: this.optionsRole,
                detectChanges: true,
              },
              {
                name: "user-secondRoleId",
                type: InputType.Select,
                label: "Deuxième rôle",
                required: false,
                default: user.secondRole?.id,
                options: this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(user.role.toLowerCase())),
                detectChanges: false,
              },
              {
                name: "user-groupId",
                type: InputType.Select,
                label: "Groupe",
                required: false,
                default: user.group?.id,
                options: this.optionsGroup,
                detectChanges: false,
              },

            )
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
