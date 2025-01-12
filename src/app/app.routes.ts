import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: "rgpd",
    loadChildren: () => import('./rgpd/rgpd-routing.module').then((m) => m.RgpdRoutingModule),
  },
];
