import { Component, Input, OnInit } from '@angular/core';
import { AbstractFormComponent } from '@shared/components/common-form/AbstractFormComponent';
import { Option } from '@shared/components/common-form/models/option';
import { Note } from '../../models/note';
import { OptionsService } from '@shared/services/options.service';
import { InputType } from '@shared/components/common-form/models/TypeInput';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NoteService } from '../../services/note.service';
import { CommonModule } from '@angular/common';
import { User } from '../../../users/models/user';
import { Group } from '../../../groups/models/group';

@Component({
  selector: 'app-form-note',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form-note.component.html',
  styleUrl: './form-note.component.css',
})
export class FormNoteComponent extends AbstractFormComponent implements OnInit {
  optionsGroup: Option[] = [];
  optionsSubject: Option[] = [];
  subjectOptions: Option[] = [];
  @Input() note?: Note;
  @Input() user!: User;

  form!: FormGroup;
  testDateDeadlineError = false;
  depositDateDeadlineError = false;
  selectedGroup: Group | null = null;

  constructor(
    private noteService: NoteService,
    private optionsService: OptionsService,
    private fb: FormBuilder,
  ) {
    super();
  }

  onInputChange(event: { form: FormGroup, input: EventTarget | null }) {
    const input = event.input as HTMLInputElement;

    if (input.name === 'note-groupId' && input.value) {
      this.testDateDeadlineError = false;
      this.depositDateDeadlineError = false;

      const groupId = parseInt(input.value);
      this.noteService.groupService.getGroupById(groupId).subscribe({
        next: group => {
          this.selectedGroup = group;

          this.validateDatesAgainstDeadline();

          this.noteService.onInputChange(event.form, input, this.fields, this.optionsSubject);
        }
      });

      setTimeout(() => {
        if (this.fields.length > 1 && this.fields[1].options) {
          this.subjectOptions = [...this.fields[1].options];
        }
      }, 300); // 300ms delay should be enough for the API call to complete
    }

    if (input.name === 'note-testDateTime' && input.value) {
      const testDate = new Date(input.value);

      this.validateTestDateAgainstDeadline(testDate);

      // Calculate deposit date (2 weeks after test date)
      const depositDate = new Date(testDate);
      depositDate.setDate(depositDate.getDate() + 14); // Add 14 days

      // Check if there's a deadline and if it's before the calculated deposit date
      if (this.selectedGroup && this.selectedGroup.notesDeadline) {
        const deadlineDate = new Date(this.selectedGroup.notesDeadline);
        deadlineDate.setHours(0, 0, 0, 0);
        depositDate.setHours(0, 0, 0, 0);

        // If deadline is before the calculated deposit date, use the deadline instead
        if (deadlineDate < depositDate) {
          depositDate.setTime(deadlineDate.getTime());
        }
      }

      const depositDateStr = depositDate.toISOString().split('T')[0];

      const depositDateInput = event.form.get('note-depositDateTime');
      if (depositDateInput) {
        depositDateInput.setValue(depositDateStr);
        this.validateDepositDateAgainstDeadline(depositDate);
      }
    }

    if (input.name === 'note-depositDateTime' && input.value) {
      const depositDate = new Date(input.value);
      this.validateDepositDateAgainstDeadline(depositDate);
    }
  }

  async createFields() {
    this.optionsGroup = await this.optionsService.getGroupOptions();
    this.optionsSubject = await this.optionsService.getResourceApogeeOptions();

    let resourceIds: string | any[] | undefined = [];
    if (this.note) {
      const resourceModules = (this.note.group as any).resourceModules;
      resourceIds = resourceModules?.map((resource: any) => resource.id);
      this.subjectOptions = this.optionsSubject.filter(value => resourceIds && resourceIds.includes(value.id));
    } else {
      this.subjectOptions = [];
    }

    // Create the form with validators
    this.form = this.fb.group({
      'note-groupId': [this.note ? this.note.group.id : '', Validators.required],
      'note-subjectId': [this.note && resourceIds ? this.note.subject.id : '', Validators.required],
      'note-description': [this.note ? this.note.description : ''],
      'note-testDateTime': [this.note ? this.note.testDateTime : '', Validators.required],
      'note-depositDateTime': [this.note ? this.note.depositDateTime : '', Validators.required],
      'note-isDeposited': [this.note ? this.note.isDeposited : false],
      'note-assignedTeacherId': [this.user.id, Validators.required],
    });

    this.fields = [
      {
        name: 'note-groupId',
        type: InputType.Select,
        label: 'Groupe étudiant',
        required: true,
        default: this.note ? this.note.group.id : '',
        options: this.optionsGroup,
        detectChanges: true,
      },
      {
        name: 'note-subjectId',
        type: InputType.Select,
        label: 'Sujet',
        required: true,
        default: this.note && resourceIds ? this.note.subject.id : '',
        options: this.subjectOptions,
        detectChanges: false,
      },
      {
        name: 'note-description',
        type: InputType.Textarea,
        label: 'Description',
        required: false,
        default: this.note ? this.note.description : '',
        detectChanges: false,
      },
      {
        name: 'note-testDateTime',
        type: InputType.Date,
        label: 'Date du test (DS/Contrôle)',
        required: true,
        default: this.note ? this.note.testDateTime : '',
        detectChanges: false,
      },
      {
        name: 'note-depositDateTime',
        type: InputType.Date,
        label: 'Date de dépôt des notes',
        required: true,
        default: this.note ? this.note.depositDateTime : '',
        detectChanges: false,
      },
      {
        name: 'note-isDeposited',
        type: InputType.Checkbox,
        label: 'Notes déjà déposés ?',
        required: false,
        default: this.note ? this.note.isDeposited : false,
        detectChanges: false,
      },
      {
        name: 'note-assignedTeacherId',
        type: InputType.Text,
        label: '',
        required: true,
        default: this.user.id,
        detectChanges: false,
        hide: true,
      },
    ];
    this.nbInputs = this.fields.length;
  }

  async resetFields(form: FormGroup) {
    form.reset({
      'note-assignedTeacherId': this.user.id,
      'note-isDeposited': false
    });

    this.subjectOptions = [];

    this.testDateDeadlineError = false;
    this.depositDateDeadlineError = false;
    this.selectedGroup = null;

    this.optionsGroup = await this.optionsService.getGroupOptions();
  }

  onSubmit(form: FormGroup) {
    if (form.valid && !this.testDateDeadlineError && !this.depositDateDeadlineError) {
      const testDateValue = form.get('note-testDateTime')?.value;

      if (testDateValue) {
        const testDate = new Date(testDateValue);

        // Recalculate deposit date to ensure it's correct
        // Calculate deposit date (2 weeks after test date)
        const depositDate = new Date(testDate);
        depositDate.setDate(depositDate.getDate() + 14); // Add 14 days

        // Check if there's a deadline and if it's before the calculated deposit date
        if (this.selectedGroup && this.selectedGroup.notesDeadline) {
          const deadlineDate = new Date(this.selectedGroup.notesDeadline);
          deadlineDate.setHours(0, 0, 0, 0);
          depositDate.setHours(0, 0, 0, 0);

          // If deadline is before the calculated deposit date, use the deadline instead
          if (deadlineDate < depositDate) {
            depositDate.setTime(deadlineDate.getTime());
          }
        }

        const depositDateStr = depositDate.toISOString().split('T')[0];
        form.get('note-depositDateTime')?.setValue(depositDateStr);
      }

      this.errorMessage.emit(undefined);
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);

      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^note-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      let observable;
      if (this.type == 'create') {
        observable = this.noteService.createNote(cleanedValues);
      } else if (this.type == 'update' && this.note) {
        observable = this.noteService.editNoteDetails(String(this.note.id), cleanedValues);
      }

      if (observable) {
        observable.subscribe({
          next: async note => {
            this.errorMessage.emit(undefined);
            this.successMessage.emit(`Note ${note.subject.label} (groupe: ${note.group.name} | professeur: ${note.assignedTeacher.casId}) ${this.type == 'create' ? 'créée' : 'modifiée'} avec succès.`);
            this.changeLoading.emit(false);
            this.updated.emit(note);
            await this.resetFields(form);
          },
          error: error => {
            this.errorMessage.emit(error.error.message);
            this.changeLoading.emit(false);
          },
        });
      }
    } else if (this.testDateDeadlineError) {
      this.errorMessage.emit('La date du test ne peut pas être après la date limite de rendu des notes');
    } else if (this.depositDateDeadlineError) {
      this.errorMessage.emit('La date de dépôt ne peut pas être après la date limite de rendu des notes');
    } else {
      this.errorMessage.emit('Veuillez remplir tous les champs obligatoires');
    }
  }

  async ngOnInit() {
    if (this.note) {
      this.submitValue = 'Modifier';

      if (this.note.group && this.note.group.id) {
        this.noteService.groupService.getGroupById(this.note.group.id).subscribe({
          next: group => {
            this.selectedGroup = group;
            this.validateDatesAgainstDeadline();
          }
        });
      }
    } else {
      this.submitValue = 'Ajouter';
    }

    await this.createFields();

    const testDateValue = this.form.get('note-testDateTime')?.value;
    const depositDateValue = this.form.get('note-depositDateTime')?.value;

    if (testDateValue) {
      const testDate = new Date(testDateValue);

      // Calculate deposit date (2 weeks after test date)
      const depositDate = new Date(testDate);
      depositDate.setDate(depositDate.getDate() + 14); // Add 14 days

      // Check if there's a deadline and if it's before the calculated deposit date
      if (this.selectedGroup && this.selectedGroup.notesDeadline) {
        const deadlineDate = new Date(this.selectedGroup.notesDeadline);
        deadlineDate.setHours(0, 0, 0, 0);
        depositDate.setHours(0, 0, 0, 0);

        // If deadline is before the calculated deposit date, use the deadline instead
        if (deadlineDate < depositDate) {
          depositDate.setTime(deadlineDate.getTime());
        }
      }

      const depositDateStr = depositDate.toISOString().split('T')[0];
      this.form.get('note-depositDateTime')?.setValue(depositDateStr);
    }

  }

  private validateDatesAgainstDeadline() {
    const testDateValue = this.form.get('note-testDateTime')?.value;
    const depositDateValue = this.form.get('note-depositDateTime')?.value;

    if (testDateValue) {
      this.validateTestDateAgainstDeadline(new Date(testDateValue));
    }

    if (depositDateValue) {
      this.validateDepositDateAgainstDeadline(new Date(depositDateValue));
    }
  }

  private validateTestDateAgainstDeadline(testDate: Date) {
    if (this.selectedGroup && this.selectedGroup.notesDeadline) {
      const deadlineDate = new Date(this.selectedGroup.notesDeadline);

      testDate.setHours(0, 0, 0, 0);
      deadlineDate.setHours(0, 0, 0, 0);

      if (testDate > deadlineDate) {
        this.testDateDeadlineError = true;
      } else {
        this.testDateDeadlineError = false;
      }
    } else {
      this.testDateDeadlineError = false;
    }
  }

  private validateDepositDateAgainstDeadline(depositDate: Date) {
    if (this.selectedGroup && this.selectedGroup.notesDeadline) {
      const deadlineDate = new Date(this.selectedGroup.notesDeadline);

      depositDate.setHours(0, 0, 0, 0);
      deadlineDate.setHours(0, 0, 0, 0);

      if (depositDate > deadlineDate) {
        this.depositDateDeadlineError = true;
      } else {
        this.depositDateDeadlineError = false;
      }
    } else {
      this.depositDateDeadlineError = false;
    }
  }
}
