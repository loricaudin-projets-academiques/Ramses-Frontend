import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';

import { TemplateFormComponent } from './template-form.component';
import { EmailTemplateService } from '../../services/email-template.service';

describe('TemplateFormComponent', () => {
  let component: TemplateFormComponent;
  let fixture: ComponentFixture<TemplateFormComponent>;
  let emailTemplateServiceSpy: jasmine.SpyObj<EmailTemplateService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('EmailTemplateService', [
      'getTemplateById',
      'createTemplate',
      'updateTemplate'
    ]);

    await TestBed.configureTestingModule({
      imports: [
        TemplateFormComponent,
        ReactiveFormsModule,
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: EmailTemplateService, useValue: spy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({})
            }
          }
        }
      ]
    }).compileComponents();

    emailTemplateServiceSpy = TestBed.inject(EmailTemplateService) as jasmine.SpyObj<EmailTemplateService>;

    fixture = TestBed.createComponent(TemplateFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.templateForm.get('name')?.value).toBe('');
    expect(component.templateForm.get('subject')?.value).toBe('');
    expect(component.templateForm.get('text')?.value).toBe('');
    expect(component.templateForm.get('html')?.value).toBe('');
    expect(component.templateForm.get('delimiter')?.value).toBe('§§');
    expect(component.variablesArray.length).toBe(0);
  });

  it('should add and remove variables', () => {
    component.addVariable();
    expect(component.variablesArray.length).toBe(1);

    component.addVariable();
    expect(component.variablesArray.length).toBe(2);

    component.removeVariable(0);
    expect(component.variablesArray.length).toBe(1);
  });

  it('should mark form as invalid when required fields are empty', () => {
    component.templateForm.setValue({
      name: '',
      subject: '',
      text: '',
      html: '',
      variables: [],
      delimiter: ''
    });

    expect(component.templateForm.valid).toBeFalse();
  });

  it('should mark form as valid when required fields are filled', () => {
    component.templateForm.setValue({
      name: 'Test Template',
      subject: 'Test Subject',
      text: 'Test content',
      html: '<p>Test HTML</p>',
      variables: [],
      delimiter: '§§'
    });

    expect(component.templateForm.valid).toBeTrue();
  });

  it('should call createTemplate when in create mode', () => {
    emailTemplateServiceSpy.createTemplate.and.returnValue(of({
      id: 1,
      name: 'Test Template',
      subject: 'Test Subject',
      text: 'Test content',
      html: '<p>Test HTML</p>',
      variables: [],
      delimiter: '§§'
    }));

    component.templateForm.setValue({
      name: 'Test Template',
      subject: 'Test Subject',
      text: 'Test content',
      html: '<p>Test HTML</p>',
      variables: [],
      delimiter: '§§'
    });

    component.onSubmit();

    expect(emailTemplateServiceSpy.createTemplate).toHaveBeenCalled();
    expect(component.success).toContain('Template créé avec succès');
  });

  it('should handle error when creating template fails', () => {
    emailTemplateServiceSpy.createTemplate.and.returnValue(throwError(() => new Error('Test error')));

    component.templateForm.setValue({
      name: 'Test Template',
      subject: 'Test Subject',
      text: 'Test content',
      html: '<p>Test HTML</p>',
      variables: [],
      delimiter: '§§'
    });

    component.onSubmit();

    expect(component.error).toContain('Erreur lors de la création du template');
  });
});
