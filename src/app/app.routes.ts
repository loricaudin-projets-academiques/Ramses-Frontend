import { Routes } from '@angular/router';
import { GestionRenduNotesComponent } from './features/notes/components/pages/gestion-rendu-notes/gestion-rendu-notes.component';

export const routes: Routes = [
  {
    path: 'notes/:id',
    title: "Rendu des Notes",
    component: GestionRenduNotesComponent
  }
];
