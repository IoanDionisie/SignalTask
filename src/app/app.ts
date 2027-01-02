import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { AuthService } from './features/auth/services/auth.service';
import { filter } from 'rxjs';
import { AppTheme, ThemeService } from './services/theme.service';
import { ToastContainerComponent } from './shared/components/toast-container/toast-container';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ToastContainerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly themeService = inject(ThemeService);
  private notifications = inject(NotificationService);

  private readonly elementRef = inject(ElementRef);
  protected readonly isDropdownOpen = signal(false);


  readonly isResetPasswordPage = signal(false);

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        const path = event.urlAfterRedirects.split(/[?#]/, 1)[0];
        this.isResetPasswordPage.set(path === '/auth/reset-password');
      });
  }

  protected toggleDropdown(event: MouseEvent) {
    event.stopPropagation();
    this.isDropdownOpen.update(open => !open);
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent) {
    // Only run the check if the dropdown is currently open
    if (!this.isDropdownOpen()) return;

    const clickedInside = this.elementRef.nativeElement.contains(event.target as Node);
    if (!clickedInside) {
      this.isDropdownOpen.set(false);
    }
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

  viewAccount() {

  }

  viewSettings() {
    
  }
}