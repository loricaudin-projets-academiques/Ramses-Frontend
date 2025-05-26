export interface EmailTemplate {
  id?: number;
  name: string;
  subject: string;
  text: string;
  html?: string;
  variables: string[];
  delimiter?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateEmailTemplateDto {
  name: string;
  subject: string;
  text: string;
  html?: string;
  variables: string[];
  delimiter?: string;
}

export interface UpdateEmailTemplateDto {
  name?: string;
  subject?: string;
  text?: string;
  html?: string;
  variables?: string[];
  delimiter?: string;
}

export interface SendEmailTemplateDto {
  to: string | string[];
  variables: Record<string, string>;
  isNotification?: boolean;
}

export interface ScheduleEmailTemplateDto extends SendEmailTemplateDto {
  scheduledTime: string | number;
}

export interface ScheduleMinutesEmailTemplateDto extends SendEmailTemplateDto {
  minutes: number;
}
