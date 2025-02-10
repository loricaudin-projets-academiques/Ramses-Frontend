import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableSecondRolesComponent } from './table-second-roles.component';

describe('TableComponent', () => {
  let component: TableSecondRolesComponent;
  let fixture: ComponentFixture<TableSecondRolesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableSecondRolesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableSecondRolesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
