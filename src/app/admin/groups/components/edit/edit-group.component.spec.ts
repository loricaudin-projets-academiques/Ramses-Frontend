import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGroupAdminComponent } from './edit-group.component';

describe('EditComponent', () => {
  let component: EditGroupAdminComponent;
  let fixture: ComponentFixture<EditGroupAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGroupAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditGroupAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
