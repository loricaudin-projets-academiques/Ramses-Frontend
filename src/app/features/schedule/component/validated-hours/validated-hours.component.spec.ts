import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidatedHoursComponent } from './validated-hours.component';

describe('ValidatedHoursComponent', () => {
  let component: ValidatedHoursComponent;
  let fixture: ComponentFixture<ValidatedHoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidatedHoursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidatedHoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
