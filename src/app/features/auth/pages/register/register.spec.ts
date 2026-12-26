import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { Register } from './register';
import { AuthService } from '../../services/auth.service';

describe('Register', () => {
  let component: Register;
  let fixture: ComponentFixture<Register>;

    const mockAuth = {
    signIn: vi.fn().mockResolvedValue(undefined),
  };


  beforeEach(async () => {
     await TestBed.configureTestingModule({
          imports: [Register],
          providers: [
            provideRouter([]),
            { provide: AuthService, useValue: mockAuth },
          ],
        }).compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
