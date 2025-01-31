import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RgpdLogListComponent } from './rgpd-log-list.component';

describe('RetractionLogComponent', () => {
  let component: RgpdLogListComponent;
  let fixture: ComponentFixture<RgpdLogListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RgpdLogListComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(RgpdLogListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
