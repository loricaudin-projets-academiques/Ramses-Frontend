import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefractorInterfaceComponent } from './refractor-interface.component';

describe('RefractorInterfaceComponent', () => {
  let component: RefractorInterfaceComponent;
  let fixture: ComponentFixture<RefractorInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefractorInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefractorInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
