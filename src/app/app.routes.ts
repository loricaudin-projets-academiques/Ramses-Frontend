import { Routes } from '@angular/router';
import { AvailableTeacherComponent } from './edt/pages/available-teacher/available-teacher.component';

export const routes: Routes = [
  {
    path: 'edt',
    children: [
      {
        path: 'available-teacher',
        component: AvailableTeacherComponent,
      },
    ],
  },
];
