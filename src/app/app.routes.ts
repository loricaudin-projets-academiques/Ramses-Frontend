import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'rgpd/consent-form', pathMatch: 'full' },
  {
    path: 'rgpd',
    loadChildren: () => import('./rgpd/rgpd-routing.module').then((m) => m.RgpdRoutingModule),
  },
  { path: '**', redirectTo: 'rgpd/consent-form' }, // Route de fallback
];
