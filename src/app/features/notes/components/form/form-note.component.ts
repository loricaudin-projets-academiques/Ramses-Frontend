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
  depositDateError = false;

  constructor(
    private noteService: NoteService,
    private optionsService: OptionsService,
    private fb: FormBuilder,
  ) {
    super();
  }

  onInputChange(event: { form: FormGroup, input: EventTarget | null }) {
    // Cast input to HTMLInputElement to access properties
    const input = event.input as HTMLInputElement;

    // If the group ID changes, update the subject options
    if (input.name === 'note-groupId' && input.value) {
      // Call the noteService's onInputChange method to fetch subjects when a group is selected
      this.noteService.onInputChange(event.form, input, this.fields, this.optionsSubject);

      // After the service call, update the local subjectOptions from fields[1].options
      // This needs to be done with a slight delay to allow the async operation to complete
      setTimeout(() => {
        if (this.fields.length > 1 && this.fields[1].options) {
          this.subjectOptions = [...this.fields[1].options];
        }
      }, 300); // 300ms delay should be enough for the API call to complete
    }

    // Handle automatic date calculation and validation
    if (input.name === 'note-testDateTime' && input.value) {
      const testDate = new Date(input.value);

      // Calculate deposit date (2 weeks after test date)
      const depositDate = new Date(testDate);
      depositDate.setDate(depositDate.getDate() + 14); // Add 14 days

      // Format the date as YYYY-MM-DD for the input
      const depositDateStr = depositDate.toISOString().split('T')[0];

      // Set the deposit date field
      const depositDateInput = event.form.get('note-depositDateTime');
      if (depositDateInput) {
        depositDateInput.setValue(depositDateStr);
      }

      // Reset deposit date error
      this.depositDateError = false;
    }

    // Validate that deposit date is not before test date
    if (input.name === 'note-depositDateTime' && input.value) {
      const depositDate = new Date(input.value);
      const testDateInput = event.form.get('note-testDateTime');

      if (testDateInput && testDateInput.value) {
        const testDate = new Date(testDateInput.value);

        if (depositDate < testDate) {
          // If deposit date is before test date, show error
          this.depositDateError = true;
          // Don't reset the date automatically, just show the error
        } else {
          // Clear error if dates are valid
          this.depositDateError = false;
        }
      }
    }
  }

  async createFields() {
    this.optionsGroup = await this.optionsService.getGroupOptions();
    this.optionsSubject = await this.optionsService.getResourceApogeeOptions();

    let resourceIds: string | any[] | undefined = [];
    if (this.note) {
      // Use type assertion for resourceModules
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

    // Keep the fields array for compatibility with the AbstractFormComponent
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
        type: InputType.Number,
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
    // Reset the form to its initial state
    form.reset({
      'note-assignedTeacherId': this.user.id,
      'note-isDeposited': false
    });

    // Reset the subject options
    this.subjectOptions = [];

    // Reset the deposit date error
    this.depositDateError = false;

    // Refresh the group options
    this.optionsGroup = await this.optionsService.getGroupOptions();
  }

  onSubmit(form: FormGroup) {
    if (form.valid && !this.depositDateError) {
      // Validate dates before submission
      const testDateValue = form.get('note-testDateTime')?.value;
      const depositDateValue = form.get('note-depositDateTime')?.value;

      if (testDateValue) {
        const testDate = new Date(testDateValue);

        // If deposit date is not set, set it to 2 weeks after test date
        if (!depositDateValue) {
          const newDepositDate = new Date(testDate);
          newDepositDate.setDate(newDepositDate.getDate() + 14);
          const newDepositDateStr = newDepositDate.toISOString().split('T')[0];
          form.get('note-depositDateTime')?.setValue(newDepositDateStr);
        } else {
          const depositDate = new Date(depositDateValue);

          // Double-check that deposit date is not before test date
          if (depositDate < testDate) {
            this.depositDateError = true;
            this.errorMessage.emit('La date de dépôt ne peut pas être antérieure à la date du contrôle');
            return; // Prevent form submission
          }
        }
      }

      this.errorMessage.emit(undefined);
      this.successMessage.emit(undefined);
      this.changeLoading.emit(true);

      // Clean up the form values for submission
      const cleanedValues = Object.entries(form.value).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^note-/, '');
        acc[newKey] = value;
        return acc;
      }, {} as Record<string, any>);

      // Create or update the note
      let observable;
      if (this.type == 'create') {
        observable = this.noteService.createNote(cleanedValues);
      } else if (this.type == 'update' && this.note) {
        observable = this.noteService.editNoteDetails(this.note.id, cleanedValues);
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
    } else if (this.depositDateError) {
      this.errorMessage.emit('La date de dépôt ne peut pas être antérieure à la date du contrôle');
    } else {
      this.errorMessage.emit('Veuillez remplir tous les champs obligatoires');
    }
  }

  async ngOnInit() {
    if (this.note) {
      this.submitValue = 'Modifier';
    } else {
      this.submitValue = 'Ajouter';
    }

    // Initialize the form and fields
    await this.createFields();

    // Check if we need to set the deposit date based on the test date
    const testDateValue = this.form.get('note-testDateTime')?.value;
    const depositDateValue = this.form.get('note-depositDateTime')?.value;

    if (testDateValue && !depositDateValue) {
      const testDate = new Date(testDateValue);
      const depositDate = new Date(testDate);
      depositDate.setDate(depositDate.getDate() + 14);
      const depositDateStr = depositDate.toISOString().split('T')[0];
      this.form.get('note-depositDateTime')?.setValue(depositDateStr);
    }

    // Validate the deposit date if both dates are set
    if (testDateValue && depositDateValue) {
      const testDate = new Date(testDateValue);
      const depositDate = new Date(depositDateValue);

      if (depositDate < testDate) {
        this.depositDateError = true;
      }
    }
  }
}
