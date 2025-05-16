import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaquetteShowRessourcesComponent } from './maquette-show-ressources.component';

describe('MaquetteShowRessourcesComponent', () => {
  let component: MaquetteShowRessourcesComponent;
  let fixture: ComponentFixture<MaquetteShowRessourcesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaquetteShowRessourcesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaquetteShowRessourcesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
