import { ComponentFixture, TestBed } from '@angular/core/testing';

<<<<<<<< HEAD:src/app/features/year/form-year/form-year.component.spec.ts
import { FormYearComponent } from './form-year.component';

describe('FormYearComponent', () => {
  let component: FormYearComponent;
  let fixture: ComponentFixture<FormYearComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormYearComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormYearComponent);
========
import { RoomStatisticsComponent } from './room-statistics.component';

describe('RoomStatisticsComponent', () => {
  let component: RoomStatisticsComponent;
  let fixture: ComponentFixture<RoomStatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoomStatisticsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoomStatisticsComponent);
>>>>>>>> develop:src/app/features/edt/pages/room-statistics/room-statistics.component.spec.ts
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
