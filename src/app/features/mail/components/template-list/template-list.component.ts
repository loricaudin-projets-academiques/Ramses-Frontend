import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmailTemplate } from '../../models/email-template.model';
import { EmailTemplateService } from '../../services/email-template.service';

@Component({
  selector: 'app-template-list',
  templateUrl: './template-list.component.html',
  styleUrls: ['./template-list.component.css'],
  standalone: true,
  imports: [CommonModule, RouterLink]
})
export class TemplateListComponent implements OnInit {
  templates: EmailTemplate[] = [];
  loading = false;
  error: string | null = null;

  constructor(private emailTemplateService: EmailTemplateService) { }

  ngOnInit(): void {
    this.loadTemplates();
  }

  loadTemplates(): void {
    this.loading = true;
    this.error = null;

    this.emailTemplateService.getAllTemplates().subscribe({
      next: (templates) => {
        this.templates = templates;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des templates: ' + (err.message || 'Erreur inconnue');
        this.loading = false;
      }
    });
  }

  deleteTemplate(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce template?')) {
      this.emailTemplateService.deleteTemplate(id).subscribe({
        next: () => {
          this.templates = this.templates.filter(template => template.id !== id);
        },
        error: (err) => {
          this.error = 'Erreur lors de la suppression du template: ' + (err.message || 'Erreur inconnue');
        }
      });
    }
  }
}
