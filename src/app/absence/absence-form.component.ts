import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Absence, AbsenceStatus } from './absence.model';
import { AbsenceService } from './absence.service';
import { User } from '../features/users/models/user';

@Component({
    selector: 'app-absence-form',
    templateUrl: './absence-form.component.html',
    styleUrls: ['./absence-form.component.scss']
})
export class AbsenceFormComponent implements OnInit {
    absenceForm: FormGroup = new FormGroup({});
    submitting = false;
    errorMessage: string | null = null;
    successMessage: string | null = null;

    motifOptions: string[] = [
        'Maladie',
        'Rendez-vous médical',
        'Événement familial',
        'Formation',
        'Autre'
    ];

    constructor(
        private fb: FormBuilder,
        private absenceService: AbsenceService
    ) { }

    ngOnInit(): void {
        this.initializeForm();
    }

    private initializeForm(): void {
        this.absenceForm = this.fb.group({
            date: [null, [Validators.required]],
            motif: [null, [Validators.required]],
            justificatif: [null],
            enseignantId: [null, [Validators.required, Validators.min(1)]],
            commentaire: ['', [Validators.maxLength(500)]]
        });
    }

    isFieldInvalid(fieldName: string): boolean {
        const field = this.absenceForm.get(fieldName);
        return field ? (field.invalid && (field.dirty || field.touched)) : false;
    }

    getErrorMessage(fieldName: string): string {
        const control = this.absenceForm.get(fieldName);

        if (!control || !control.errors) {
            return '';
        }

        const errors = control.errors;

        if (errors['required']) {
            return 'Ce champ est obligatoire';
        }
        if (errors['min']) {
            return 'La valeur doit être supérieure à 0';
        }
        if (errors['maxlength']) {
            return `Le texte ne doit pas dépasser ${errors['maxlength'].requiredLength} caractères`;
        }

        return 'Ce champ contient une erreur';
    }

    handleFileInput(event: Event): void {
        const fileInput = event.target as HTMLInputElement;
        const file = fileInput.files?.[0];

        if (file) {
            // Vérification de la taille du fichier (5MB max)
            const maxSize = 5 * 1024 * 1024; // 5MB en octets
            if (file.size > maxSize) {
                this.errorMessage = 'Le fichier ne doit pas dépasser 5MB';
                fileInput.value = '';
                return;
            }

            // Vérification du type de fichier
            const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
            if (!allowedTypes.includes(file.type)) {
                this.errorMessage = 'Format de fichier non supporté. Utilisez JPG, PNG ou PDF';
                fileInput.value = '';
                return;
            }

            this.absenceForm.patchValue({
                justificatif: file
            });
        }
    }

    async onSubmit(): Promise<void> {
        if (this.absenceForm.invalid || this.submitting) {
            return;
        }

        this.submitting = true;
        this.errorMessage = null;
        this.successMessage = null;

        try {
            const formValue = this.absenceForm.value;

            const absence: Absence = {
                id: formValue.id,
                date: formValue.date,
                motif: formValue.motif,
                justificatif: formValue.justificatif,
                status: AbsenceStatus.EN_ATTENTE,
                enseignant: { id: formValue.enseignantId } as User
            };

            const createdAbsence = await this.absenceService.createAbsence(absence).toPromise();

            this.successMessage = 'Demande d\'absence enregistrée avec succès';
            this.absenceForm.reset();
            this.absenceForm.markAsPristine();
            this.absenceForm.markAsUntouched();

        } catch (error: any) {
            this.errorMessage = error.message || 'Une erreur est survenue lors de l\'enregistrement de l\'absence';
            console.error('Erreur lors de la création de l\'absence:', error);
        } finally {
            this.submitting = false;
        }
    }

    resetForm(): void {
        this.absenceForm.reset();
        this.errorMessage = null;
        this.successMessage = null;
        this.absenceForm.markAsPristine();
        this.absenceForm.markAsUntouched();
    }

    // Méthode appelée lors de la fermeture des messages d'alerte
    dismissAlert(): void {
        this.errorMessage = null;
        this.successMessage = null;
    }
}
