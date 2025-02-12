import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Field} from "../../../../shared/components/common-form/models/field";
import {User} from "../../../../features/users/models/user";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {Role} from "../../../../features/users/models/role";
import {OptionsService} from "../../../../shared/services/options.service";
import {Option} from "../../../../shared/components/common-form/models/option";
import {FormGroup} from "@angular/forms";
import {UserAdminService} from "../../services/user-admin.service";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";

@Component({
  selector: 'app-form-user-admin',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './form-user-admin.component.html',
  styleUrl: './form-user-admin.component.css'
})
export class FormUserAdminComponent implements OnInit {
  fields:Field[] = [];
  optionsRole: Option[] = [];
  optionsGroup: Option[] = [];
  optionsSecondRole: Option[] = [];
  nbInputs: number = 0;
  submitValue: string = "Ajouter";
  @Input() type: 'update' | 'create' = 'create'
  @Input()  user?:User;
  @Output() changeLoading: EventEmitter<boolean> = new EventEmitter();
  @Output() errorMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() successMessage: EventEmitter<string | undefined> = new EventEmitter();
  @Output() userUpdated: EventEmitter<User> = new EventEmitter();
  constructor(
    private optionsService: OptionsService,
    private userAdminService: UserAdminService,
  ) {}

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    this.userAdminService.onInputChange(event.form, event.input, this.fields, this.optionsSecondRole);
  }

  async createFields() {
    this.optionsRole = this.optionsService.getRoleOptions();
    this.optionsGroup = await this.optionsService.getGroupOptions();
    this.optionsSecondRole = await this.optionsService.getSecondRoleOptions();
    const tmpSecondRole = this.user ? this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(<string>this.user?.role.toLowerCase())) : this.optionsSecondRole.filter(value => value.name.toLowerCase().includes(Role.STUDENT.toLowerCase()))
    this.fields = [
      {
        name: "user-casId",
        type: InputType.Text,
        label: "Identifiant Universitaire",
        required: true,
        default: this.user ? this.user.casId : '',
        detectChanges: false,
      },
      {
        name: "user-lastName",
        type: InputType.Text,
        label: "Nom de famille",
        required: true,
        default: this.user ? this.user.lastName : '',
        detectChanges: false,
      },
      {
        name: "user-firstName",
        type: InputType.Text,
        label: "Prénom",
        required: true,
        default: this.user ? this.user.firstName : '',
        detectChanges: false,
      },
      {
        name: "user-email",
        type: InputType.Text,
        label: "E-Mail",
        required: true,
        default: this.user ? this.user.email : '',
        detectChanges: false,
      },
      {
        name: "user-role",
        type: InputType.Select,
        label: "Role",
        required: true,
        default: this.user ? this.user.role : Role.STUDENT,
        options: this.optionsRole,
        detectChanges: true,
      },
      {
        name: "user-secondRoleId",
        type: InputType.Select,
        label: "Deuxième rôle",
        required: false,
        default: this.user ? this.user.secondRole?.id : '',
        options: tmpSecondRole,
        detectChanges: false,
      },
      {
        name: "user-groupId",
        type: InputType.Select,
        label: "Groupe",
        required: false,
        default: this.user ? this.user.group?.id : '',
        options: this.optionsGroup,
        detectChanges: false,
        hide: this.user ? this.user.role != Role.STUDENT : false,
      },
      {
        name: 'user-dateBorn',
        type: InputType.Date,
        label: "Date de naissance",
        required: false,
        default: this.user ? this.user.dateBorn : null,
        detectChanges: false,
      },
      {
        name: 'user-resourceCode',
        type: InputType.Number,
        label: "Code ressource (EDT)",
        required: false,
        default: this.user ? this.user.resourceCode : '',
        detectChanges: false,
      }
    ];
    this.nbInputs = this.fields.length
  }
  async resetFields(form: FormGroup) {
    const {roleOptions, secondRoleOptions, groupOptions} = await this.userAdminService.resetInputs(form, this.fields);
    this.optionsRole = roleOptions;
    this.optionsSecondRole = secondRoleOptions;
    this.optionsGroup = groupOptions;
  }

  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.errorMessage.emit(undefined)
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^user-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      let observable ;
      if (this.type == 'create') {
        observable = this.userAdminService.createUser(cleanedValues)
      } else if (this.type == 'update' && this.user) {
        observable = this.userAdminService.updateUserById(this.user.id, cleanedValues)
      }
      if (observable) {
        observable.subscribe({
          next: async user => {
            this.errorMessage.emit(undefined)
            this.successMessage.emit(`Utilisateur ${user.firstName} ${user.lastName} (${user.id}) crée avec succes.`);
            this.changeLoading.emit(false);
            this.userUpdated.emit(user)
            await this.resetFields(form);

          },
          error: error => {
            this.errorMessage.emit(error.error.message)
            this.changeLoading.emit(false);
          }
        });
      }
    } else {
      this.errorMessage.emit('Formulaire invalide')
    }

  }
  async ngOnInit() {
    if (this.user) {
      this.submitValue = 'Modifier';
    }
    await this.createFields();
  }
}
