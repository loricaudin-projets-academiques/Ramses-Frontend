import { Routes } from '@angular/router';
import { MaquetteListComponent } from './component/maquette-list/maquette-list.component';
import { MaquetteFormComponent } from './component/maquette-form/maquette-form.component';
import { PlanningGridComponent } from './component/planning/planning-grid/planning-grid.component';
import { PlanningFormComponent } from './component/planning/planning-form/planning-form.component';
import { RessourceListComponent } from './component/ressource-list/ressource-list.component';
import { RessourceFormComponent } from './component/ressource-form/ressource-form.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'planning',
    pathMatch: 'full'
  },
  {
    path: 'planning',
    component: PlanningGridComponent
  },
  {
    path: 'planning/edit/:ressourceId/:semaine',
    component: PlanningFormComponent
  },
  {
    path: 'ressources',
    children: [
      {
        path: '',
        redirectTo: 'maquettes',
        pathMatch: 'full'
      },
      {
        path: 'maquettes',
        component: MaquetteListComponent
      },
      {
        path: 'maquettes/new',
        component: MaquetteFormComponent
      },
      {
        path: 'maquettes/:id/edit',
        component: MaquetteFormComponent
      },
      {
        path: 'maquettes/:id/ressources',
        component: RessourceListComponent
      },
      {
        path: 'maquettes/:id/ressources/new',
        component: RessourceFormComponent
      },
      {
        path: 'maquettes/:id/ressources/:ressourceId/edit',
        component: RessourceFormComponent
      }
    ]
  }
];