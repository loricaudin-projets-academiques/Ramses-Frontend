import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateStudyReportComponent } from './generate-study-report.component';

describe('GenerateStudyReportComponent', () => {
  let component: GenerateStudyReportComponent;
  let fixture: ComponentFixture<GenerateStudyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerateStudyReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateStudyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
