import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormNoteAdminComponent } from './form-note-admin.component';

describe('FormComponent', () => {
  let component: FormNoteAdminComponent;
  let fixture: ComponentFixture<FormNoteAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormNoteAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormNoteAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
