import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionRenduNotesComponent } from './gestion-rendu-notes.component';

describe('GestionRenduNotesComponent', () => {
  let component: GestionRenduNotesComponent;
  let fixture: ComponentFixture<GestionRenduNotesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionRenduNotesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionRenduNotesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
