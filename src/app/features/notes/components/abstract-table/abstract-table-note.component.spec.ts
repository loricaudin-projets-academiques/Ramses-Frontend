import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbstractTableNoteComponent } from './abstract-table-note.component';

describe('AbstractTableComponent', () => {
  let component: AbstractTableNoteComponent;
  let fixture: ComponentFixture<AbstractTableNoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbstractTableNoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbstractTableNoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
