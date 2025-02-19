import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSecondRoleAdminComponent } from './form-second-role-admin.component';

describe('FormComponent', () => {
  let component: FormSecondRoleAdminComponent;
  let fixture: ComponentFixture<FormSecondRoleAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSecondRoleAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSecondRoleAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
