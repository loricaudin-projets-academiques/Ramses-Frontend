import { ComponentFixture, TestBed } from '@angular/core/testing';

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
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
