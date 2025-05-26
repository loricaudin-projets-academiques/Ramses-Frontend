import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MailTemplate, MailTemplateService } from 'app/services/mail-template.service';

@Component({
  selector: 'app-mail-template-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './mail-template-form.component.html',
  styleUrls: ['./mail-template-form.component.css']
})
export class MailTemplateFormComponent implements OnInit {
  @Input() template: MailTemplate | null = null;
  @Output() close = new EventEmitter<boolean>();
  @Output() refresh = new EventEmitter<void>();

  form: MailTemplate = {
    name: '',
    subject: '',
    text: '',
    html: '',
    variables: [],
    delimiter: '§§'
  };
  variableInput = '';
  isEdit = false;

  constructor(private mailTemplateService: MailTemplateService) {}

  ngOnInit() {
    if (this.template) {
      this.form = { ...this.template };
      this.isEdit = true;
    }
  }

  addVariable() {
    if (this.variableInput && !this.form.variables.includes(this.variableInput)) {
      this.form.variables.push(this.variableInput);
      this.variableInput = '';
    }
  }

  removeVariable(v: string) {
    this.form.variables = this.form.variables.filter(x => x !== v);
  }

  save() {
    if (this.isEdit && this.form.id) {
      this.mailTemplateService.update(this.form.id, this.form).subscribe(() => {
        this.close.emit(true);
      });
    } else {
      this.mailTemplateService.create(this.form).subscribe(() => {
        this.close.emit(true);
      });
    }
  }

  cancel() {
    this.close.emit(false);
  }
}
