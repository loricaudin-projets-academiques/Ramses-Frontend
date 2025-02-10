import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondRoleAdminComponent } from './second-role.component';

describe('ComponentsComponent', () => {
  let component: SecondRoleAdminComponent;
  let fixture: ComponentFixture<SecondRoleAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecondRoleAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondRoleAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
