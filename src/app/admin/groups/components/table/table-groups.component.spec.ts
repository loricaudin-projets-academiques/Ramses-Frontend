import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableGroupsAdminComponent } from './table-groups.component';

describe('TableComponent', () => {
  let component: TableGroupsAdminComponent;
  let fixture: ComponentFixture<TableGroupsAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableGroupsAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableGroupsAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
