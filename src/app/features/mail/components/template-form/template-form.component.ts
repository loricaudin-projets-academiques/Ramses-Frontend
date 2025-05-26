import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EmailTemplateService } from '../../services/email-template.service';
import { EmailTemplate } from '../../models/email-template.model';

@Component({
  selector: 'app-template-form',
  templateUrl: './template-form.component.html',
  styleUrls: ['./template-form.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class TemplateFormComponent implements OnInit {
  templateForm: FormGroup;
  isEditMode = false;
  templateId: number | null = null;
  loading = false;
  error: string | null = null;
  success: string | null = null;

  constructor(
    private fb: FormBuilder,
    private emailTemplateService: EmailTemplateService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.templateForm = this.createForm();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.templateId = +id;
      this.loadTemplate(this.templateId);
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      subject: ['', [Validators.required]],
      text: ['', [Validators.required]],
      html: [''],
      variables: this.fb.array([]),
      delimiter: ['§§', [Validators.required]]
    });
  }

  get variablesArray(): FormArray {
    return this.templateForm.get('variables') as FormArray;
  }

  addVariable(): void {
    this.variablesArray.push(this.fb.control('', Validators.required));
  }

  removeVariable(index: number): void {
    this.variablesArray.removeAt(index);
  }

  loadTemplate(id: number): void {
    this.loading = true;
    this.emailTemplateService.getTemplateById(id).subscribe({
      next: (template) => {
        this.updateForm(template);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement du template: ' + (err.message || 'Erreur inconnue');
        this.loading = false;
      }
    });
  }

  updateForm(template: EmailTemplate): void {
    // Clear existing variables
    while (this.variablesArray.length) {
      this.variablesArray.removeAt(0);
    }

    // Add each variable from the template
    template.variables.forEach(variable => {
      this.variablesArray.push(this.fb.control(variable, Validators.required));
    });

    // Update the form values
    this.templateForm.patchValue({
      name: template.name,
      subject: template.subject,
      text: template.text,
      html: template.html || '',
      delimiter: template.delimiter || '§§'
    });
  }

  onSubmit(): void {
    if (this.templateForm.invalid) {
      this.markFormGroupTouched(this.templateForm);
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = null;

    const formValue = this.templateForm.value;

    if (this.isEditMode && this.templateId) {
      this.emailTemplateService.updateTemplate(this.templateId, formValue).subscribe({
        next: () => {
          this.success = 'Template mis à jour avec succès';
          this.loading = false;
          setTimeout(() => this.router.navigate(['/mail/templates']), 1500);
        },
        error: (err) => {
          this.error = 'Erreur lors de la mise à jour du template: ' + (err.message || 'Erreur inconnue');
          this.loading = false;
        }
      });
    } else {
      this.emailTemplateService.createTemplate(formValue).subscribe({
        next: () => {
          this.success = 'Template créé avec succès';
          this.loading = false;
          setTimeout(() => this.router.navigate(['/mail/templates']), 1500);
        },
        error: (err) => {
          this.error = 'Erreur lors de la création du template: ' + (err.message || 'Erreur inconnue');
          this.loading = false;
        }
      });
    }
  }

  // Helper method to mark all controls in a form group as touched
  markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Preview the template with sample data
  previewTemplate(): void {
    // Implementation for preview functionality could be added here
    alert('Fonctionnalité de prévisualisation à implémenter');
  }
}
