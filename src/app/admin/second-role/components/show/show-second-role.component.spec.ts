import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowSecondRoleAdminComponent } from './show-second-role.component';

describe('ShowSecondRoleComponent', () => {
  let component: ShowSecondRoleAdminComponent;
  let fixture: ComponentFixture<ShowSecondRoleAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowSecondRoleAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowSecondRoleAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
