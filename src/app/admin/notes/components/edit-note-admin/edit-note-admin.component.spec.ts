import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditNoteAdminComponent } from './edit-note-admin.component';

describe('EditNoteAdminComponent', () => {
  let component: EditNoteAdminComponent;
  let fixture: ComponentFixture<EditNoteAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditNoteAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditNoteAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
