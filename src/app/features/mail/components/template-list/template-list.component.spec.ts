import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { TemplateListComponent } from './template-list.component';
import { EmailTemplateService } from '../../services/email-template.service';

describe('TemplateListComponent', () => {
  let component: TemplateListComponent;
  let fixture: ComponentFixture<TemplateListComponent>;
  let emailTemplateServiceSpy: jasmine.SpyObj<EmailTemplateService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('EmailTemplateService', ['getAllTemplates', 'deleteTemplate']);

    await TestBed.configureTestingModule({
      imports: [
        TemplateListComponent,
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: EmailTemplateService, useValue: spy }
      ]
    }).compileComponents();

    emailTemplateServiceSpy = TestBed.inject(EmailTemplateService) as jasmine.SpyObj<EmailTemplateService>;
    emailTemplateServiceSpy.getAllTemplates.and.returnValue(of([]));

    fixture = TestBed.createComponent(TemplateListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load templates on init', () => {
    expect(emailTemplateServiceSpy.getAllTemplates).toHaveBeenCalled();
  });

  it('should handle error when loading templates fails', () => {
    emailTemplateServiceSpy.getAllTemplates.and.returnValue(throwError(() => new Error('Test error')));
    component.loadTemplates();
    expect(component.error).toContain('Erreur lors du chargement des templates');
    expect(component.loading).toBeFalse();
  });

  it('should delete template when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    emailTemplateServiceSpy.deleteTemplate.and.returnValue(of({}));

    component.templates = [{ id: 1, name: 'Test', subject: 'Test Subject', text: 'Test Text', variables: [] }];
    component.deleteTemplate(1);

    expect(emailTemplateServiceSpy.deleteTemplate).toHaveBeenCalledWith(1);
    expect(component.templates.length).toBe(0);
  });

  it('should not delete template when not confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.templates = [{ id: 1, name: 'Test', subject: 'Test Subject', text: 'Test Text', variables: [] }];
    component.deleteTemplate(1);

    expect(emailTemplateServiceSpy.deleteTemplate).not.toHaveBeenCalled();
    expect(component.templates.length).toBe(1);
  });
});
