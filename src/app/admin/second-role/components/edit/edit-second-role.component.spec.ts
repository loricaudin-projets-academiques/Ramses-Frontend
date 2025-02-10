import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditSecondRoleAdminComponent } from './edit-second-role.component';

describe('EditSecondRoleComponent', () => {
  let component: EditSecondRoleAdminComponent;
  let fixture: ComponentFixture<EditSecondRoleAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditSecondRoleAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditSecondRoleAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
