import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConsentFormComponent } from './consent-form/consent-form.component';
import { DataManagementComponent } from './data-management/data-management.component';
import { RgpdLogsComponent } from './rgpd-logs/rgpd-logs.component';

const routes: Routes = [
  { path: 'consent-form', component: ConsentFormComponent }, // Formulaire de consentement
  { path: 'data-management', component: DataManagementComponent }, // Gestion des données
  { path: 'rgpd-logs', component: RgpdLogsComponent }, // Logs RGPD
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RgpdRoutingModule {}
