import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowNoteAdminComponent } from './show-note-admin.component';

describe('ShowNoteAdminComponent', () => {
  let component: ShowNoteAdminComponent;
  let fixture: ComponentFixture<ShowNoteAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowNoteAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowNoteAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
