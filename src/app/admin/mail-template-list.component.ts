import { Component, OnInit } from '@angular/core';
import { MailTemplate, MailTemplateService } from 'app/services/mail-template.service';

@Component({
  selector: 'app-mail-template-list',
  templateUrl: './mail-template-list.component.html',
  styleUrls: ['./mail-template-list.component.css']
})
export class MailTemplateListComponent implements OnInit {
  templates: MailTemplate[] = [];
  showForm = false;
  selectedTemplate: MailTemplate | null = null;

  constructor(private mailTemplateService: MailTemplateService) {}

  ngOnInit() {
    this.loadTemplates();
  }

  loadTemplates() {
    this.mailTemplateService.getAll().subscribe(templates => this.templates = templates);
  }

  openCreateForm() {
    this.selectedTemplate = null;
    this.showForm = true;
  }

  editTemplate(template: MailTemplate) {
    this.selectedTemplate = template;
    this.showForm = true;
  }

  deleteTemplate(template: MailTemplate) {
    if (template.id && confirm('Supprimer ce template ?')) {
      this.mailTemplateService.delete(template.id).subscribe(() => this.loadTemplates());
    }
  }

  closeForm(refresh: boolean) {
    this.showForm = false;
    this.selectedTemplate = null;
    if (refresh) this.loadTemplates();
  }
}
