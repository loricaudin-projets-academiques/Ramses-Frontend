import {Component, OnInit} from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {TableGroupsAdminComponent} from "./table/table-groups.component";
import {GroupAdminService} from "../services/group-admin.service";
import {FormGroupAdminComponent} from "./form/form-group.component";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {UserService} from "../../../features/users/services/user.service";
import {AuthService} from "../../../core/services/auth.service";
import {AdminService} from "../../admin.service";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {MenuItem} from "../../../shared/models/menu-item";

@Component({
  selector: 'app-groups-admin',
  standalone: true,
  imports: [
    TableGroupsAdminComponent,
    CommonComponentComponent,
    CommonFormComponent
  ],
  templateUrl: './groups-admin.component.html',
  styleUrl: './groups-admin.component.css'
})
export class GroupsAdminComponent implements OnInit {
  loading: boolean = false;
  errorMessage: string | undefined;
  groups: Group[] = [];
  fields:Field[] = [
    {
      name: "group-name",
      type: InputType.Text,
      label: "Nom",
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
  constructor(
    private userService: UserService,
    private groupService: GroupAdminService,
    private authService: AuthService,
    private adminService: AdminService,
  ) {
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^group-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.groupService.createGroupe(cleanedValues).subscribe(
        groupe => {
          this.loading = false;
          this.errorMessage = undefined;
          this.groups.push(groupe);
        },
        error => {
          this.authService.getNotConnectedUser(error);
          this.loading = false;
          this.errorMessage = error.error.message;
          console.error('Erreur lors de l\'édition d\'un groupe : ', error);

        }
      );
    } else {
      this.errorMessage = 'Formulaire invalide';
    }
  }

  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(user => {
      this.adminService.checkPermissions(user);
      const options = this.adminService.getSemesterOptions();
      this.fields.push(
        {
          name: "group-semester",
          type: InputType.Select,
          label: "Semestre",
          required: true,
          default: "",
          options: options,
          detectChanges: false,
        },
      )
      this.groupService.getAllGroups().subscribe(
        groups => {
          this.groups = groups;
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
            this.groups = [];
            this.errorMessage = error.message;
            this.loading = false;
            console.error('Erreur lors du chargement des groupes:', error);
          }
        },
      )
    });

  }
}
