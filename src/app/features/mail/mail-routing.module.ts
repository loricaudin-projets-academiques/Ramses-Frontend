import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { MailComponent } from './components/mail.component';
import { TemplateListComponent } from './components/template-list/template-list.component';
import { TemplateFormComponent } from './components/template-form/template-form.component';

const routes: Routes = [
  {
    path: '',
    component: MailComponent,
    children: [
      { path: '', redirectTo: 'templates', pathMatch: 'full' },
      { path: 'templates', component: TemplateListComponent },
      { path: 'templates/new', component: TemplateFormComponent },
      { path: 'templates/:id/edit', component: TemplateFormComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MailRoutingModule { }
