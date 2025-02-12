import {Component, OnInit} from '@angular/core';
import {Group} from "../../../features/groups/models/group";
import {TableGroupsAdminComponent} from "./table/table-groups.component";
import {filter} from "rxjs";
import {CommonComponentComponent} from "../../../shared/components/common-component/common-component.component";
import {CommonFormComponent} from "../../../shared/components/common-form/common-form.component";
import {Field} from "../../../shared/components/common-form/models/field";
import {InputType} from "../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {AdminAbstractComponent} from "../../admin-abstract.component";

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
export class GroupsAdminComponent extends AdminAbstractComponent implements OnInit {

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
  constructor(
  ) {
    super();
    this.menuItems = [
      {
        side: false,
        type: 'back',
        link: '/admin',
      },
    ]
  }
  onSoftErrorMessage(message: string | undefined): void {
    this.softErrorMessage = message;
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.softErrorMessage = undefined;
      this.loading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^group-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.groupAdminService.createGroupe(cleanedValues).subscribe({
        next: (group: Group) => {
          this.loading = false;
          this.softErrorMessage = undefined;
          this.successMessage = `Groupe ${group.name} crée avec succes.`;
          this.groups.push(group);
        },
        error: (error) => {
          this.loading = false;
          this.softErrorMessage = error.error.message;
        }
      });
    } else {
      this.softErrorMessage = 'Formulaire invalide';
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
      this.groupAdminService.getAllGroups().subscribe(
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
