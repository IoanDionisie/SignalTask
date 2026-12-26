import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { vi } from 'vitest';
import { ResetPassword } from './reset-password';
import { AuthService } from '../../services/auth.service';

describe('ResetPassword', () => {
  let component: ResetPassword;
  let fixture: ComponentFixture<ResetPassword>;
  let authMock: { updatePassword: ReturnType<typeof vi.fn>; signOut: ReturnType<typeof vi.fn> };
  let routerMock: { navigateByUrl: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    authMock = {
      updatePassword: vi.fn(),
      signOut: vi.fn(),
    };
    routerMock = {
      navigateByUrl: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ResetPassword],
      providers: [
        { provide: AuthService, useValue: authMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ResetPassword);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component with an invalid initial form', () => {
    expect(component).toBeTruthy();
    expect(component.form.invalid).toBe(true);
  });

  it('should update password, sign out, and redirect to login on valid submit', async () => {
    authMock.updatePassword.mockResolvedValue(undefined);
    authMock.signOut.mockResolvedValue(undefined);
    routerMock.navigateByUrl.mockResolvedValue(true);

    component.form.setValue({
      password: 'newPassword123',
      confirmPassword: 'newPassword123',
    });

    await component.submit();

    expect(authMock.updatePassword).toHaveBeenCalledWith('newPassword123');
    expect(authMock.signOut).toHaveBeenCalled();
    expect(routerMock.navigateByUrl).toHaveBeenCalledWith('/auth/login');
    expect(component.submitting()).toBe(false);
  });
});