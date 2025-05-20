import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageInternalServerErrorComponent } from './page-internal-server-error.component';

describe('PageAccessDeniedComponent', () => {
  let component: PageInternalServerErrorComponent;
  let fixture: ComponentFixture<PageInternalServerErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageInternalServerErrorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageInternalServerErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
