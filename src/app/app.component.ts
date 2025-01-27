import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { EnseignantModule } from './services/enseignant.module';
import { AffectationModule } from './services/affectations.module';
import { EnseignantListComponent } from './enseignants/composants/enseignant-list/enseignant-list.component';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,EnseignantModule,AffectationModule ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'erp-temp';
}
