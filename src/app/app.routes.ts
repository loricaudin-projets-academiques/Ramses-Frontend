import { Routes } from '@angular/router';
import { AvailableTeacherComponent } from './edt/pages/available-teacher/available-teacher.component';
import { EditEdtComponent } from './edt/pages/edit-edt/edit-edt.component';

export const routes: Routes = [
  {
    path: 'edt',
    children: [
      {
        path: 'available-teacher',
        component: AvailableTeacherComponent,
      },
      {
        path: 'edit-edt',
        component: EditEdtComponent,
      }
    ],
  },
];
