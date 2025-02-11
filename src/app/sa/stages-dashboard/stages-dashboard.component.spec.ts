import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StagesDashboardComponent } from './stages-dashboard.component';

describe('StagesDashboardComponent', () => {
  let component: StagesDashboardComponent;
  let fixture: ComponentFixture<StagesDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StagesDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StagesDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
