import {Component, Input, OnInit} from '@angular/core';
import {AbstractFormComponent} from "../../../../shared/components/common-form/AbstractFormComponent";
import {OptionsService} from "../../../../shared/services/options.service";
import {SecondRole} from "../../../../features/second-role/models/second-role";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {Option} from "../../../../shared/components/common-form/models/option";
import {SecondRoleAdminService} from "../../services/second-role-admin.service";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";

@Component({
  selector: 'app-form-second-role-admin',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './form-second-role-admin.component.html',
  styleUrl: './form-second-role-admin.component.css'
})
export class FormSecondRoleAdminComponent extends AbstractFormComponent implements OnInit {
  optionsRole: Option[] = [];
  @Input() secondRole?:SecondRole;
  constructor(
    private optionsService: OptionsService,
    private secondRoleAdminService: SecondRoleAdminService,
  ) {
    super();
  }
  async createFields() {
    this.optionsRole = await this.optionsService.getRoleOptions();
    this.fields = [
      {
        name: "second-role-name",
        type: InputType.Text,
        label: "Nom",
        required: true,
        default: this.secondRole ? this.secondRole.name : '',
        detectChanges: false,
      },
      {
        name: "second-role-mainRole",
        type: InputType.Select,
        label: "Role",
        required: true,
        default: this.secondRole ? this.secondRole.mainRole : '',
        options: this.optionsRole,
        detectChanges: false,
      },
    ];
    this.nbInputs = this.fields.length
  }
  async resetFields(form: FormGroup) {
    const {optionsRole} = await this.secondRoleAdminService.resetInputs(form, this.fields);
    this.optionsRole = optionsRole
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.errorMessage.emit(undefined)
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^second-role-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      let observable;
      if (this.type == 'create') {
        observable = this.secondRoleAdminService.createSecondRole(cleanedValues)
      } else if (this.type == 'update' && this.secondRole && this.secondRole.id) {
        observable = this.secondRoleAdminService.updateSecondRoleById(this.secondRole.id, cleanedValues)
      }
      if (observable)
        observable.subscribe({
          next: async (secondRole: SecondRole) => {
            this.errorMessage.emit(undefined)
            this.successMessage.emit(`Second rôle ${secondRole.name} ${this.type == 'create' ? 'crée' : 'modifié'} avec succés.`);
            this.changeLoading.emit(false);
            this.updated.emit(secondRole)
            await this.resetFields(form);
          },
          error: (error) => {
            this.errorMessage.emit(error.error.message)
            this.changeLoading.emit(false);
          }
        });
    } else {
      this.errorMessage.emit('Formulaire invalide')
    }
  }
  async ngOnInit() {
    if (this.secondRole) {
      this.submitValue = 'Modifier';
    }
    await this.createFields();
  }

}
