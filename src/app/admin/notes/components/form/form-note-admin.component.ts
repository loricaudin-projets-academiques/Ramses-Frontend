import {Component, Input, OnInit} from '@angular/core';
import {AbstractFormComponent} from "../../../../shared/components/common-form/AbstractFormComponent";
import {OptionsService} from "../../../../shared/services/options.service";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {FormGroup} from "@angular/forms";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {Note} from "../../../../features/notes/models/note";
import {Option} from "../../../../shared/components/common-form/models/option";
import {Role} from "../../../../features/users/models/role";
import {NoteAdminService} from "../../services/note-admin.service";
import {NoteService} from "../../../../features/notes/services/note.service";
import { RolesService } from 'app/features/users/services/roles.service';

@Component({
  selector: 'app-form-note-admin',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './form-note-admin.component.html',
  styleUrl: './form-note-admin.component.css'
})
export class FormNoteAdminComponent extends AbstractFormComponent implements OnInit {
  optionsGroup:Option[] = []
  optionsTeachers: Option[] = []
  optionsSubject: Option[] = []
  @Input() note?:Note;
  teacherRole: Role | undefined;

  constructor(
    private optionsService: OptionsService,
    private notesAdminService: NoteAdminService,
    private noteService: NoteService,
    private roleService: RolesService
  ) {
    super();
  }

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    this.noteService.onInputChange(event.form, event.input, this.fields, this.optionsSubject);
  }
  async createFields() {
    this.optionsGroup = await this.optionsService.getGroupOptions();
    this.optionsTeachers = await this.optionsService.getUserOptions(this.teacherRole)
    this.optionsSubject = await this.optionsService.getResourceApogeeOptions();
    let resourceIds;
    if (this.note) {
      resourceIds = this.note.group.resourceModules?.map((resource) => resource.id);
    }
    this.fields = [
      {
        name: "note-groupId",
        type: InputType.Select,
        label: "Groupe étudiant",
        required: true,
        default: this.note ? this.note.group.id : '',
        options: this.optionsGroup,
        detectChanges: true,
      },
      {
        name: "note-subjectId",
        type: InputType.Select,
        label: "Sujet",
        required: true,
        default: this.note && resourceIds ? this.note.subject.id : '',
        options: this.note && resourceIds ? this.optionsSubject.filter(value => resourceIds && resourceIds.includes(value.id)): [],
        detectChanges: false,
      },
      {
        name: "note-description",
        type: InputType.Textarea,
        label: "Description",
        required: false,
        default: this.note ? this.note.description : '',
        detectChanges: false,
      },
      {
        name: "note-testDateTime",
        type: InputType.Date,
        label: "Date du test (DS/Contrôle)",
        required: true,
        default: this.note ? this.note.testDateTime : '',
        detectChanges: false,
      },
      {
        name: "note-depositDateTime",
        type: InputType.Date,
        label: "Date de dépôt des notes",
        required: true,
        default: this.note ? this.note.depositDateTime : '',
        detectChanges: false,
      },
      {
        name: "note-isDeposited",
        type: InputType.Checkbox,
        label: "Notes déjà déposés ?",
        required: false,
        default: this.note ? this.note.isDeposited : false,
        detectChanges: false,
      },
      {
        name: "note-assignedTeacherId",
        type: InputType.Select,
        label: "Professeur",
        required: true,
        default: this.note ? this.note.assignedTeacher.id : '',
        options: this.optionsTeachers,
        detectChanges: false,
      },

    ];
    this.nbInputs = this.fields.length
  }

  async resetFields(form: FormGroup) {
    const {optionsTeachers, groupOptions} = await this.notesAdminService.resetInputs(form, this.fields);
    this.optionsGroup = groupOptions;
    this.optionsTeachers = optionsTeachers;
  }
  onSubmit(form: FormGroup) {
    if (form.valid) {
      this.errorMessage.emit(undefined)
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^note-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);
      let observable ;
      if (this.type == 'create') {
        observable = this.notesAdminService.createNote(cleanedValues)
      } else if (this.type == 'update' && this.note) {
        observable = this.notesAdminService.updateNoteById(this.note.id, cleanedValues)
      }
      if (observable) {
        observable.subscribe({
          next: async note => {
            this.errorMessage.emit(undefined)
            this.successMessage.emit(`Note ${note.subject.label} (groupe: ${note.group.name} | professeur: ${note.assignedTeacher.casId}) ${this.type == 'create' ? 'crée' : 'modifié'} avec succes.`);
            this.changeLoading.emit(false);
            this.updated.emit(note)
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
    this.teacherRole = await this.roleService.getRoleByName("Professeur").toPromise()

    if (this.note) {
      this.submitValue = 'Modifier';
    }
    await this.createFields();
  }

}
