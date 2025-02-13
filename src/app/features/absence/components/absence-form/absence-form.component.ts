import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbsenceService } from '../../service/absence.service';
import { CommonFormComponent } from '../../../../shared/components/common-form/common-form.component';
import { Field, InputType } from '../../../../shared/components/common-form/models/field';
import { Role } from '../../../users/models/role'; 
import { Absence, AbsenceStatus } from '../../models/absence.model';
import { Motif } from '../../models/Motif';
import { Statut } from '../../models/Statut';
import { BackgroundAnimationComponent } from "../../../../shared/background-animation/background-animation.component";
import { UserService } from '../../../users/services/user.service';
import { AbstractFormComponent } from '../../../../shared/components/common-form/AbstractFormComponent';
import {Option} from "../../../../shared/components/common-form/models/option";
import { OptionsService } from '../../../../shared/services/options.service';
import { filter } from 'rxjs';


@Component({
  selector: 'app-absence-form',
  standalone: true,
  imports: [CommonModule, CommonFormComponent, BackgroundAnimationComponent],
  templateUrl: './absence-form.component.html',
  styleUrl: './absence-form.component.css',
})
export class AbsenceFormComponent extends AbstractFormComponent implements OnInit {
  optionsTeacher: Option[] = []
  @Input() absence?: Absence;

  constructor(
    private optionsService: OptionsService,
    private absenceService: AbsenceService,
    private userService: UserService
  ) {
    super();
  }

  async ngOnInit() {
    await this.initializeFields();
  }

  // Initialisation des champs pour CommonFormComponent
  async initializeFields() {
    this.optionsTeacher = await this.optionsService.getUserOptions(Role.TEACHER);
    this.userService.currentUser$.pipe(
      filter(value => value !== null)
    ).subscribe(user =>  {
      this.fields.push({
        name: 'abs-id',
        type: InputType.Select,
        label: 'User absent',
        required: true,
        default: user.id,
        detectChanges: false,
        options:this.optionsTeacher
      });
      const optionsRole = Object.values(Role).map((role) => ({
        id: role,
        name: role,
      }));
      this.fields.push({
        name: "abs-role",
        type: InputType.Select,
        label: "Role",
        required: true,
        default: Role.TEACHER,
        detectChanges: true,
        options: optionsRole,
      });
      // Champ texte date abs debut
      this.fields.push({
        name: 'abs-dateD',
        type: InputType.Date,
        label: 'Date du premier jour d\'absence',
        required: true,
        default: '',
        detectChanges: false
      });

    // Champ texte date abs fin
    this.fields.push({
      name: 'abs-dateF',
      type: InputType.Date,
      label: 'Date du dernier jour d\'absence',
      required: true,
      default: '',
      detectChanges: false
    });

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
      default: Motif.MALADIE,
      detectChanges: false
    });

    // Champ justificatifs
    this.fields.push({
      name: 'abs-justificatif',
      type: InputType.File,
      label: 'Justificatif de l\'absence',
      required: false,
      default: '',
      detectChanges: false
    });

    // Options pour le champ select
    const optionsStatus = Object.values(Statut).map((statut) => ({
      id: statut,
      name: statut,
    }));

    // Champ select Statut
    this.fields.push({
        name: 'abs-statut',
        type: InputType.Select,
        label: 'Statut de l\'absence',
        required: true,
        default: Statut.PENDING,
        options: optionsStatus,
        detectChanges: false
      });
      this.nbInputs = this.fields.length

    })
  }

  // Soumission du formulaire
  onSubmit(formValue: FormGroup): void {
    console.log(formValue)
    // Nettoyer les clés du formulaire
    const cleanedValues = Object.entries(formValue).reduce((acc, [key, value]) => {
        const newKey = key.replace(/^abs-/, ''); 
        acc[newKey] = value;
        return acc;
    }, {} as Record<string, any>);

    // Construire un objet conforme au type `Absence`
    const absence: Absence = {
        userId: cleanedValues['id'] || 0,
        dateDebut: cleanedValues['dateD'] || new Date(),
        dateFin: cleanedValues['dateF'] || new Date(),
        justification: cleanedValues['motif'] || '',
        status: cleanedValues['status'] || AbsenceStatus.EN_ATTENTE,
    };

    console.log("abs",absence);

    // Appel au service pour enregistrer l'absence
    /*this.absenceService.createAbsence(absence).subscribe({
      next: () => {
          this.successMessage = 'Absence ajoutée avec succès.';
          this.submitting = false;
      },
      error: (error) => {
          this.errorMessage = 'Une erreur est survenue : ' + error.message;
          this.submitting = false;
      },
    });*/
  }

  onInputChange(event: { form: FormGroup, input: HTMLInputElement }) {
    this.absenceService.onInputChange(event.form, event.input, this.fields);
  }
}
