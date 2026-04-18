import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      providers: [AuthGuard]
    });

    guard = TestBed.inject(AuthGuard);
    router = TestBed.inject(Router);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should block access when token is missing', () => {
    spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));
    localStorage.removeItem('token');

    const canActivate = guard.canActivate({} as any, { url: '/orders' } as any);

    expect(canActivate).toBeFalse();
    expect(router.navigate).toHaveBeenCalled();
  });

  it('should allow access when token exists', () => {
    localStorage.setItem('token', 'sample-token');

    const canActivate = guard.canActivate({} as any, { url: '/orders' } as any);

    expect(canActivate).toBeTrue();
  });
});
