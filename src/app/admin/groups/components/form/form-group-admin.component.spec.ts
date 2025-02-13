import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormGroupAdminComponent } from './form-group-admin.component';

describe('FormComponent', () => {
  let component: FormGroupAdminComponent;
  let fixture: ComponentFixture<FormGroupAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormGroupAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
