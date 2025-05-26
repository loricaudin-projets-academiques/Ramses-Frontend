import { ComponentFixture, TestBed } from '@angular/core/testing';

<<<<<<<< HEAD:src/app/features/edt/pages/edit-edt-popup/edit-edt-popup.component.spec.ts
import { EditEdtPopupComponent } from './edit-edt-popup.component';

describe('EditEdtPopupComponent', () => {
  let component: EditEdtPopupComponent;
  let fixture: ComponentFixture<EditEdtPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEdtPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEdtPopupComponent);
========
import { AbsenceComponent } from './absence.component';

describe('AbsenceComponent', () => {
  let component: AbsenceComponent;
  let fixture: ComponentFixture<AbsenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbsenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbsenceComponent);
>>>>>>>> edt/dev:src/app/features/absence/components/absence/absence.component.spec.ts
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
