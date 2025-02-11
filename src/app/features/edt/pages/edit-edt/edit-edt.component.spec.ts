import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditEdtComponent } from './edit-edt.component';

describe('EditEdtComponent', () => {
  let component: EditEdtComponent;
  let fixture: ComponentFixture<EditEdtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditEdtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditEdtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
