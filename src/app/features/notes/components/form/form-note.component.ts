import {Component, Input, OnInit} from '@angular/core';
import {AbstractFormComponent} from "../../../../shared/components/common-form/AbstractFormComponent";
import {Option} from "../../../../shared/components/common-form/models/option";
import {Note} from "../../models/note";
import {OptionsService} from "../../../../shared/services/options.service";
import {InputType} from "../../../../shared/components/common-form/models/TypeInput";
import {FormGroup} from "@angular/forms";
import {NoteService} from "../../services/note.service";
import {CommonFormComponent} from "../../../../shared/components/common-form/common-form.component";
import {User} from "../../../users/models/user";

@Component({
  selector: 'app-form-note',
  standalone: true,
  imports: [
    CommonFormComponent
  ],
  templateUrl: './form-note.component.html',
  styleUrl: './form-note.component.css'
})
export class FormNoteComponent extends AbstractFormComponent implements OnInit {
  optionsGroup:Option[] = []
  optionsSubject: Option[] = []
  @Input() note?:Note;
  @Input() user!:User;
  constructor(
    private noteService: NoteService,
    private optionsService: OptionsService,
  ) {
    super();
  }
  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    this.noteService.onInputChange(event.form, event.input, this.fields, this.optionsSubject);
  }
  async createFields() {
    this.optionsGroup = await this.optionsService.getGroupOptions();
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
        name: 'note-assignedTeacherId',
        type: InputType.Number,
        label: '',
        required: true,
        default: this.user.id,
        detectChanges: false,
        hide: true,
      }
    ];
    this.nbInputs = this.fields.length
  }

  async resetFields(form: FormGroup) {
    const {groupOptions} = await this.noteService.resetInputs(form, this.fields);
    this.optionsGroup = groupOptions;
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
      let observable;
      if (this.type == 'create') {
        observable = this.noteService.createNote(cleanedValues)
      } else if (this.type == 'update' && this.note) {
        observable = this.noteService.editNoteDetails(this.note.id, cleanedValues)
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
    if (this.note) {
      this.submitValue = 'Modifier';
    }
    await this.createFields();
  }
}
