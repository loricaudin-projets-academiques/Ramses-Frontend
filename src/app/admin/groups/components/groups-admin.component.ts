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
import {TemplateModalComponent} from "../../../shared/components/template-modal/template-modal.component";
import {MenuItem} from "../../../shared/models/menu-item";
import {Option} from "../../../shared/components/common-form/models/option";
import {AdminService} from "../../admin.service";
import {OptionsService} from "../../../shared/services/options.service";
import {Role} from "../../../features/users/models/role";

@Component({
  selector: 'app-groups-admin',
  standalone: true,
  imports: [
    TableGroupsAdminComponent,
    CommonComponentComponent,
    CommonFormComponent,
    TemplateModalComponent
  ],
  templateUrl: './groups-admin.component.html',
  styleUrl: './groups-admin.component.css'
})
export class GroupsAdminComponent extends AdminAbstractComponent implements OnInit {
  optionsSemester: Option[] = []
  groups: Group[] = [];
  fields:Field[] = []
  menuItempsModalAjouter: MenuItem[] = [
    {
      side: false,
      type: 'save',
      onClick: () => {
        const submit = document.getElementById('groupsubmit');
        if (submit) {
          submit.click();
        }
      },
    }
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
      this.successMessage = undefined;
      this.errorMessage = undefined;
      this.softLoading = true;
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^group-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      this.groupAdminService.createGroupe(cleanedValues).subscribe({
        next: async (group: Group) => {
          this.softLoading = false;
          this.successMessage = `Groupe ${group.name} crée avec succes.`;
          this.groups.push(group);
          await this.resetFields(form);
          const modal = document.getElementById("static-modal");
          if (modal) {
            modal.classList.add("hidden");
          }
        },
        error: (error) => {
          this.softLoading = false;
          this.softErrorMessage = error.error.message;
        }
      });
    } else {
      this.softErrorMessage = 'Formulaire invalide';
    }
  }
  async resetFields(form: FormGroup) {
    const {optionsSemester} = await this.groupAdminService.resetInputs(form, this.fields);
    this.optionsSemester = optionsSemester
  }
  async createFields() {
    this.optionsSemester = this.optionsService.getSemesterOptions();
    this.fields = [
      {
        name: "group-name",
        type: InputType.Text,
        label: "Nom",
        required: true,
        default: "",
        detectChanges: false,
      },
      {
        name: "group-semester",
        type: InputType.Select,
        label: "Semestre",
        required: true,
        default: "",
        options: this.optionsSemester,
        detectChanges: false,
      },
    ];
  }
  ngOnInit() {
    this.loading = true;
    this.errorMessage = undefined;
    this.userService.currentUser$.pipe(
      filter(user => user !== null)
    ).subscribe(async user => {
      this.adminService.checkPermissions(user);
      await this.createFields()
      this.groupAdminService.getAllGroups().subscribe({
        next: (groups: Group[]) => {
          this.groups = groups;
          this.loading = false;
          this.errorMessage = undefined;
        },
        error: (error) => {
          this.groups = [];
          this.errorMessage = error.message;
          this.loading = false;
        }
      });
    });

  }
}
