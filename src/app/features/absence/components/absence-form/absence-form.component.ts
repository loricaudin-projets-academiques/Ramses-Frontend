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
import { RoleService } from 'app/features/users/services/roles.service';
import { AccessEnum } from 'app/features/users/models/access.enum';
import { AccessService } from 'app/features/users/services/access.service';


@Component({
  selector: 'app-absence-form',
  standalone: true,
  imports: [CommonModule, CommonFormComponent],
  templateUrl: './absence-form.component.html',
  styleUrl: './absence-form.component.css',
})
export class AbsenceFormComponent
  extends AbstractFormComponent
  implements OnInit
{
  optionsTeacher: Option[] = [];
  @Input() absence?: Absence;
  userId: string | undefined;

  constructor(
    private optionsService: OptionsService,
    private absenceService: AbsenceService,
    private userService: UserService,
    private roleService: RoleService,
    private accessService: AccessService,
    private router: Router
  ) {
    super();
  }

  async ngOnInit() {
    await this.initializeFields();
  }

  // Initialisation des champs pour CommonFormComponent
  async initializeFields() {
    let teacherRole;
    this.roleService.getRoleByName("Professeur").subscribe(data => {
      teacherRole = data;
    });
    this.optionsTeacher = await this.optionsService.getUserOptions(teacherRole);
    this.userService.currentUser$.pipe(
      filter(value => value !== null)
    ).subscribe(async user =>  {
      const hasAccess = await firstValueFrom(this.accessService.checkPermission(user.id, AccessEnum.creation_absence)).then((res) => { return res });
      if (hasAccess) {
          this.fields.push({
            name: 'abs-id',
            type: InputType.Select,
            label: 'User absent',
            required: true,
            default: user.id,
            detectChanges: false,
            options:this.optionsTeacher
          });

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
      } else {
        this.userId = user.id;
      }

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
          label: "Date du dernier jour d'absence",
          required: true,
          default: '',
          detectChanges: false,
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
          label: "Motif de l'absence",
          required: true,
          options: motifOptions,
          default: Motif.MALADIE,
          detectChanges: false,
        });

    // Champ justificatifs
    this.fields.push({
      name: 'abs-justificatif',
      type: InputType.File,
      label: 'Justificatif de l\'absence',
      required: false,
      default: '',
      detectChanges: true
    });
    
    this.nbInputs = this.fields.length

    })
  }

  // Soumission du formulaire
  async onSubmit(formGroup: FormGroup): Promise<void> {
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

    const statusMapping: Record<string, AbsenceStatus> = {
      'Non justifié': AbsenceStatus.REJETEE,
      Justifié: AbsenceStatus.VALIDEE,
      'En attente': AbsenceStatus.EN_ATTENTE,
    };
    
    const statusForm = statusMapping[cleanedValues['statut']] || AbsenceStatus.EN_ATTENTE;
    // Construire un objet conforme au modèle `Absence`
    const absence: Absence = {
      userId: cleanedValues['id'] !== undefined ? cleanedValues['id'] : this.userId,
      dateDebut: new Date(cleanedValues['dateD']),
      dateFin: new Date(cleanedValues['dateF']),
      justification: cleanedValues['motif'] || null,
      justificationURL: cleanedValues['justificatif'] || null,
      status: statusForm,
    };

    console.log('Objet absence préparé :', absence);

    this.absenceService.createAbsence(absence).subscribe({
      next: () => {
        console.log('Absence ajoutée avec succès.');
        alert('Absence ajoutée avec succès.');
        this.router.navigate(['/absences']);
      },
      error: (error) => {
        console.error("Erreur lors de l'ajout de l'absence :", error);
        alert('Une erreur est survenue : ' + error.message);
      },
    });
  }

  onInputChange(event: { form: FormGroup; input: HTMLInputElement }) {
    console.log();
    this.absenceService.onInputChange(event.form, event.input, this.fields);
  }
}
