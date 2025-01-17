import { Routes } from '@angular/router';
import { HomeComponent } from '@sa/home/home.component';
import { OffreComponent } from '@sa/offre/offre.component';
import { OffreDetailComponent } from '@sa/offre-detail/offre-detail.component';
import { DiscussionComponent } from '@sa/discussion/discussion.component';
import { PostulationComponent } from '@sa/postulation/postulation.component';
import { PageNotFoundComponent } from '@shared/components/page-not-found/page-not-found.component';
import {RedirectionComponent} from "./redirection/redirection.component";

export const routes: Routes = [
  // Add the home route
  {
    path: '',
    component: HomeComponent
  },
  {
    path : 'home',
    redirectTo: ''
  },

  // Add the offres route
  {
    path: 'offres',
    component: OffreComponent
  },

  // Add the offre detail route
  {
    path : 'offre/:id',
    component: OffreDetailComponent
  },

  // Add the discussion route
  {
    path: 'discussion',
    component: DiscussionComponent
  },
  {
    path : 'discussions',
    redirectTo: 'discussion'
  },

  // Add the postulation
  {
    path : 'postulation',
    component: PostulationComponent
  },
  {
    path : 'postulations',
    redirectTo: 'postulation'
  },

  // Add the error 404 route
  {
    path: '**',
    component: PageNotFoundComponent
  },
  { path: 'redirection', component: RedirectionComponent },

];
