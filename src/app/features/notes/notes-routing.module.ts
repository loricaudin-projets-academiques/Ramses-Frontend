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
import { SemesterEndDateComponent } from './components/semester-end-date/semester-end-date.component';
import { NotesAdminDashboardComponent } from './components/notes-admin-dashboard/notes-admin-dashboard.component';
import { ProfessorSubmissionStatsComponent } from './components/professor-submission-stats/professor-submission-stats.component';
import { ExtensionRequestComponent } from './components/extension-request/extension-request.component';
import { ExtensionApprovalComponent } from './components/extension-approval/extension-approval.component';
import { ExtensionHistoryComponent } from './components/extension-history/extension-history.component';
import { adminGuard } from '@core/guards/admin.guard';
import { teacherAdminGuard } from '@core/guards/teacher-admin.guard';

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
      { path: 'semester-end-date', component: SemesterEndDateComponent, canActivate: [adminGuard] },
      { path: 'admin-dashboard', component: NotesAdminDashboardComponent, canActivate: [adminGuard] },
      { path: 'professor-submission-stats', component: ProfessorSubmissionStatsComponent, canActivate: [adminGuard] },
      { path: 'extension-request', component: ExtensionRequestComponent, canActivate: [teacherAdminGuard] },
      { path: ':id/extension-request', component: ExtensionRequestComponent, canActivate: [teacherAdminGuard] },
      { path: 'extension-approval', component: ExtensionApprovalComponent, canActivate: [adminGuard] },
      { path: 'extension-history', component: ExtensionHistoryComponent, canActivate: [teacherAdminGuard] },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NotesRoutingModule {
}
