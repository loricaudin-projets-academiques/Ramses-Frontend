import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableNoteAdminComponent } from './table-notes-admin.component';

describe('TableComponent', () => {
  let component: TableNoteAdminComponent;
  let fixture: ComponentFixture<TableNoteAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableNoteAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableNoteAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
