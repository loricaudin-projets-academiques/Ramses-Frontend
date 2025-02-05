import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpInterceptorFn, provideHttpClient, withInterceptors } from "@angular/common/http";

const withCredentialsInterceptor: HttpInterceptorFn = (req, next) => {
  const credentialsReq = req.clone({
    withCredentials: true
  });
  return next(credentialsReq);
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([withCredentialsInterceptor])
    ),
  ],
 
};
