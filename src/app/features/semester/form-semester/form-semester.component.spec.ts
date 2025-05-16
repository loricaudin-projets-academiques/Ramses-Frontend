import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSemesterComponent } from './form-semester.component';

describe('FormSemesterComponent', () => {
  let component: FormSemesterComponent;
  let fixture: ComponentFixture<FormSemesterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSemesterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSemesterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
