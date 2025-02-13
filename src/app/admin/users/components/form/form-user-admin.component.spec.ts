import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormUserAdminComponent } from './form-user-admin.component';

describe('FormComponent', () => {
  let component: FormUserAdminComponent;
  let fixture: ComponentFixture<FormUserAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormUserAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormUserAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
