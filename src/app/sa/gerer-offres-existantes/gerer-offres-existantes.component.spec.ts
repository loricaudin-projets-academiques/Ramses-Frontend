import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GererOffresExistantesComponent } from './gerer-offres-existantes.component';

describe('GererOffresExistantesComponent', () => {
  let component: GererOffresExistantesComponent;
  let fixture: ComponentFixture<GererOffresExistantesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GererOffresExistantesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GererOffresExistantesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
