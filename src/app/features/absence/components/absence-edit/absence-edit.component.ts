import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbsenceService } from '../../service/absence.service';
import { CommonFormComponent } from '../../../../shared/components/common-form/common-form.component';
import {
  Field,
  InputType,
} from '../../../../shared/components/common-form/models/field';
import { Role } from '../../../users/models/role';
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { Motif } from '../../models/Motif';
import { Statut } from '../../models/Statut';
import { UserService } from '../../../users/services/user.service';
import { AbstractFormComponent } from '../../../../shared/components/common-form/AbstractFormComponent';
import { Option } from '../../../../shared/components/common-form/models/option';
import { OptionsService } from '../../../../shared/services/options.service';
import { filter, firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import { monitorEventLoopDelay } from 'perf_hooks';
import { ActivatedRoute } from '@angular/router';
import { AccessService } from 'app/features/users/services/access.service';
import { AccessEnum } from 'app/features/users/models/access.enum';


@Component({
  selector: 'app-absence-edit',
  standalone: true,
  imports: [CommonModule, CommonFormComponent],
  templateUrl: './absence-edit.component.html',
  styleUrl: './absence-edit.component.css',
})
export class AbsenceEditComponent
  extends AbstractFormComponent
  implements OnInit
{
  optionsTeacher: Option[] = [];
  absence!: Absence;

  constructor(
    private optionsService: OptionsService,
    private absenceService: AbsenceService,
    private userService: UserService,
    private router: Router,
    private accessService: AccessService,
    private route: ActivatedRoute
  ) {
    super();
  }

  async ngOnInit() {
    this.absenceService
      .getAbsenceById(Number(this.route.snapshot.paramMap.get('id')))
      .subscribe({
        next: async (data) => {
          console.log('Absence récupérée avec succès.');
          this.absence = data;
          await this.initializeFields();
        },
        error: (error) => {
          console.error("Erreur lors de la récupération de l'absence :", error);
          alert('Une erreur est survenue : ' + error.message);
        },
      });
  }

  // Initialisation des champs pour CommonFormComponent
  async initializeFields() {
    this.userService.currentUser$.pipe(
      filter(value => value !== null)
    ).subscribe(async user =>  {

      const hasAccess = await firstValueFrom(this.accessService.checkPermission(user.id, AccessEnum.creation_absence)).then((res) => { return res });
      if (hasAccess) {
        // Options pour le champ select
    const optionsStatus = Object.entries(Statut).map(([key, statut]) => ({
      id: key,
      name: statut,
    }));
    // Champ select Statut
    const selected = optionsStatus.find(option => option.id === this.absence.status);
    this.fields.push({
        name: 'abs-statut',
        type: InputType.Select,
        label: 'Statut de l\'absence',
        required: true,
        options: optionsStatus,
        default: selected?.id,
        detectChanges: false
      });
    }
    // Motif abs
    // Options pour le champ select
    const motifOptions = Object.values(Motif).map((motif) => ({
      id: motif,
      name: motif,
    }));
    this.fields.push({
      name: 'abs-motif',
      type: InputType.Select,
      label: 'Motif de l\'absence',
      required: true,
      options: motifOptions,
      default: this.absence.justification ? motifOptions.find(option => 
        option.name === this.absence?.justification)?.name : Motif.MALADIE,
      detectChanges: false
    });

        // Champ justificatifs
        this.fields.push({
          name: 'abs-justificatif',
          type: InputType.File,
          label: "Justificatif de l'absence",
          required: false,
          default: this.absence.justificationURL,
          detectChanges: true,
        });

    
      this.nbInputs = this.fields.length
    })
  }

  // Soumission du formulaire
  onSubmit(formGroup: FormGroup): void {
    if (formGroup.invalid) {
      console.error(
        'Le formulaire est invalide. Veuillez vérifier les champs.'
      );
      return;
    }

    // Récupérer les valeurs brutes du formulaire
    const formValues = formGroup.getRawValue();
    // Nettoyer les clés pour enlever le préfixe `abs-`
    const cleanedValues = Object.entries(formValues).reduce(
      (acc, [key, value]) => {
        const newKey = key.replace(/^abs-/, '');
        acc[newKey] = value;
        return acc;
      },
      {} as Record<string, any>
    );

    this.absence.justificationURL = cleanedValues['justificatif'] || null;
    this.absence.justification = cleanedValues['motif'] || null;
    this.absence.status = cleanedValues['statut'];

    console.log('Objet absence préparé :', this.absence);

    this.absenceService.updateAbsence(this.absence).subscribe({
      next: () => {
        console.log('Absence modifiée avec succès.');
        alert('Absence modifiée avec succès.');
        this.router.navigate(['/absences']);
      },
      error: (error) => {
        console.error("Erreur lors de la modification de l'absence :", error);
        alert('Une erreur est survenue : ' + error.message);
      },
    });
  }

  onInputChange(event: { form: FormGroup; input: HTMLInputElement }) {
    this.absenceService.onInputChange(event.form, event.input, this.fields);
  }
}
