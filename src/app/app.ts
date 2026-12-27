import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { AuthService } from './features/auth/services/auth.service';
import { JsonPipe } from '@angular/common';
import { filter } from 'rxjs';
import { AppTheme, ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly themeService = inject(ThemeService);


  readonly isResetPasswordPage = signal(false);

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        const path = event.urlAfterRedirects.split(/[?#]/, 1)[0];
        this.isResetPasswordPage.set(path === '/auth/reset-password');

        console.log('Current path:', path);
        console.log('Reset page:', this.isResetPasswordPage());
      });
  }

  onThemeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.themeService.setTheme(select.value as AppTheme);
  }

  ngOnInit() {
       console.log("User logged in is", this.auth);
  }

  async logout(): Promise<void> {
    await this.auth.signOut();
    await this.router.navigateByUrl('/auth/login');
  }
}