import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LessonInfosComponent } from './lesson-infos.component';

describe('LessonInfosComponent', () => {
  let component: LessonInfosComponent;
  let fixture: ComponentFixture<LessonInfosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LessonInfosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LessonInfosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
