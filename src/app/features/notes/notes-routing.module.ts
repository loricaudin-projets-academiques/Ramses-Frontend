import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotesComponent } from './components/notes.component';
import { NoteDetailsComponent } from './components/details/details.component';
import { NoteEditComponent } from './components/note-edit/note-edit.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { GenerateStudyReportComponent } from './components/generate-study-report/generate-study-report.component';
import { NoteAddComponent } from './components/note-add/note-add.component';
import { NoteTrackingComponent } from './components/note-tracking/note-tracking.component';
import { NoteStatisticsComponent } from './components/note-statistics/note-statistics.component';

const routes: Routes = [
  { path: '',
    component: NotesComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'add', component: NoteAddComponent },
      { path: 'tracking', component: NoteTrackingComponent },
      { path: ':id/details', component: NoteDetailsComponent },
      { path: ':id/edit', component: NoteEditComponent },
      { path: 'studyReport', component: GenerateStudyReportComponent },
      { path: 'statistics', component: NoteStatisticsComponent },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotesRoutingModule {
}
