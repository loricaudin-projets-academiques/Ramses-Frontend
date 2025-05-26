import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MailTemplateListComponent } from './mail-template-list.component';
import { MailTemplateFormComponent } from './mail-template-form.component';

@NgModule({
  declarations: [
    MailTemplateListComponent,
    MailTemplateFormComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    MailTemplateListComponent,
    MailTemplateFormComponent
  ]
})
export class MailTemplateAdminModule {}
