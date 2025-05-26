import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthBlockGuard } from './auth-block.guard';
import { UserService } from '../../features/users/services/user.service';
import { of } from 'rxjs';

describe('AuthBlockGuard', () => {
  let guard: typeof AuthBlockGuard;
  let userServiceMock: jasmine.SpyObj<UserService>;

  beforeEach(() => {
    userServiceMock = jasmine.createSpyObj('UserService', [], {
      currentUser$: of(null)
    });

    TestBed.configureTestingModule({
      providers: [
        { provide: UserService, useValue: userServiceMock }
      ]
    });

    guard = AuthBlockGuard;
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow access when user is authenticated', () => {
    // Set up the mock to return an authenticated user
    Object.defineProperty(userServiceMock, 'currentUser$', {
      get: () => of({ id: '1', name: 'Test User' })
    });

    const route = {} as ActivatedRouteSnapshot;
    const state = {} as RouterStateSnapshot;

    // Test the guard
    guard(route, state).subscribe(result => {
      expect(result).toBeTrue();
    });
  });

  it('should redirect to home when user is not authenticated', () => {
    // Set up the mock to return null (not authenticated)
    Object.defineProperty(userServiceMock, 'currentUser$', {
      get: () => of(null)
    });

    const route = {} as ActivatedRouteSnapshot;
    const state = {} as RouterStateSnapshot;

    // Test the guard
    guard(route, state).subscribe(result => {
      // Should return a UrlTree for redirection
      expect(result).not.toBeTrue();
    });
  });
});
