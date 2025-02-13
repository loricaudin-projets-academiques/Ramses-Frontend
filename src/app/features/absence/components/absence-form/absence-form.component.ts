import { Component, OnInit } from '@angular/core';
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

@Component({
  selector: 'app-absence-form',
  standalone: true,
  imports: [CommonModule, CommonFormComponent, BackgroundAnimationComponent],
  templateUrl: './absence-form.component.html',
  styleUrl: './absence-form.component.css',
})
export class AbsenceFormComponent implements OnInit {
  absenceForm: FormGroup = new FormGroup({});
  submitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  // Champs pour le formulaire
  fields: Field[] = [];

  constructor(
    private fb: FormBuilder,
    private absenceService: AbsenceService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.initializeFields();
  }

  // Initialisation du formulaire avec Angular FormBuilder
  initializeForm(): void {
    this.absenceForm = this.fb.group({
      userCasId: ['', Validators.required],
      userRole: [Role.STUDENT, Validators.required],
    });
  }

  // Initialisation des champs pour CommonFormComponent
  initializeFields(): void {
    // Champ texte id univ
    this.fields.push({
      name: 'abs-id',
      type: InputType.Text,
      label: 'Identifiant Universitaire de l\'étudiant absent',
      required: true,
      default: '',
      detectChanges: false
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
      name: 'abs-justif',
      type: InputType.File,
      label: 'Justificatif de l\'absence',
      required: true,
      default: '',
      detectChanges: false
    });

    // Options pour le champ select
    const optionsRole = Object.values(Role).map((role) => ({
      id: role,
      name: role,
    }));

    // Champ select Role
    this.fields.push({
        name: 'abs-role',
        type: InputType.Select,
        label: 'Role',
        required: true,
        default: Role.STUDENT,
        options: optionsRole,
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
  }

  // Soumission du formulaire
    onSubmit(formValue: any): void {
        this.submitting = true;

        // Nettoyer les clés du formulaire
        const cleanedValues = Object.entries(formValue).reduce((acc, [key, value]) => {
            const newKey = key.replace(/^user-/, ''); 
            acc[newKey] = value;
            return acc;
        }, {} as Record<string, any>);

        // Construire un objet conforme au type `Absence`
        const absence: Absence = {
            id: cleanedValues['id'] || null,
            dateDebut: cleanedValues['date'] || new Date(),
            dateFin: cleanedValues['date'] || new Date(),
            justification: cleanedValues['motif'] || '',
            status: cleanedValues['status'] || AbsenceStatus.EN_ATTENTE,
            user: cleanedValues['enseignant'] || null
        };

        // Appel au service pour enregistrer l'absence
        this.absenceService.createAbsence(absence).subscribe({
            next: () => {
                this.successMessage = 'Absence ajoutée avec succès.';
                this.submitting = false;
            },
            error: (error) => {
                this.errorMessage = 'Une erreur est survenue : ' + error.message;
                this.submitting = false;
            },
        });
    }
}
