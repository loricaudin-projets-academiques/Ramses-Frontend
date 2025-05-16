import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainEdtComponent } from './main-edt.component';

describe('MainEdtComponent', () => {
  let component: EditEdtComponent;
  let fixture: ComponentFixture<EditEdtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainEdtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainEdtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
