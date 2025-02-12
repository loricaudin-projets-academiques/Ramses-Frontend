import {Component, Input, OnInit} from '@angular/core';
import {Group} from "../../../../features/groups/models/group";
import {AbstractFormComponent} from "../../../../shared/components/common-form/AbstractFormComponent";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {OptionsService} from "../../../../shared/services/options.service";
import {GroupAdminService} from "../../services/group-admin.service";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {Option} from "../../../../shared/components/common-form/models/option";

@Component({
  selector: 'app-form-group-admin',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './form-group-admin.component.html',
  styleUrl: './form-group-admin.component.css'
})
export class FormGroupAdminComponent extends AbstractFormComponent implements OnInit {
  optionsSemester: Option[] = []
  @Input() group?:Group;
  constructor(
    private optionsService: OptionsService,
    private groupAdminService: GroupAdminService,
  ) {
    super();
  }
  async createFields() {
    this.optionsSemester = this.optionsService.getSemesterOptions();
    this.fields = [
      {
        name: "group-name",
        type: InputType.Text,
        label: "Nom",
        required: true,
        default: this.group ? this.group.name : '',
        detectChanges: false,
      },
      {
        name: "group-semester",
        type: InputType.Select,
        label: "Semestre",
        required: true,
        default: this.group ? this.group.semester : '',
        options: this.optionsSemester,
        detectChanges: false,
      },
      {
        name: "group-resourceCode",
        type: InputType.Number,
        label: "Code ressource (EDT)",
        required: false,
        default: this.group ? this.group.resourceCode : '',
        detectChanges: false,
      },
    ];
    this.nbInputs = this.fields.length
  }
  async resetFields(form: FormGroup) {
    const {optionsSemester} = await this.groupAdminService.resetInputs(form, this.fields);
    this.optionsSemester = optionsSemester;
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.errorMessage.emit(undefined)
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^group-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      let observable ;
      if (this.type == 'create') {
        observable = this.groupAdminService.createGroupe(cleanedValues)
      } else if (this.type == 'update' && this.group && this.group.id) {
        observable = this.groupAdminService.updateGroupeById(this.group.id, cleanedValues)
      }
      if (observable)
      observable.subscribe({
        next: async (group: Group) => {
          this.errorMessage.emit(undefined)
          this.successMessage.emit(`Groupe ${group.name} ${this.type == 'create' ? 'crée' : 'modifié'} avec succes.`);
          this.changeLoading.emit(false);
          this.updated.emit(group)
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
    if (this.group) {
      this.submitValue = 'Modifier';
    }
    await this.createFields();
  }
}
