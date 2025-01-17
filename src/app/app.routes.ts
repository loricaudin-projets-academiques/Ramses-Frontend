import { Routes } from '@angular/router';
import { HomeComponent } from '@sa/home/home.component';
import { PageNotFoundComponent } from '@shared/components/page-not-found/page-not-found.component';
import {RedirectionComponent} from "./redirection/redirection.component";

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: '**',
    component: PageNotFoundComponent
  },
  { path: 'redirection', component: RedirectionComponent },

];
