import { ComponentFixture, TestBed } from '@angular/core/testing';

<<<<<<<< HEAD:src/app/features/edt/pages/main-edt/main-edt.component.spec.ts
import { MainEdtComponent } from './main-edt.component';
========
import { EditEdtComponent } from './edt.component';
>>>>>>>> develop:src/app/features/edt/pages/edt/edt.component.spec.ts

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
