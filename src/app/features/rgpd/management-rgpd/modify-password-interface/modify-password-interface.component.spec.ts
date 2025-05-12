import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyPasswordInterfaceComponent } from './modify-password-interface.component';

describe('ModifyPasswordInterfaceComponent', () => {
  let component: ModifyPasswordInterfaceComponent;
  let fixture: ComponentFixture<ModifyPasswordInterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifyPasswordInterfaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifyPasswordInterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
