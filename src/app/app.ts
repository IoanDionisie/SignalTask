import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="navbar">
      <a routerLink="/tasks">Tasks</a>
      <a routerLink="/settings">Settings</a>
    </header>

    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar { display: flex; gap: 1rem; padding: 1rem; background: #f8fafc; border-bottom: 1px solid #e2e8f0; }
    .container { max-width: 600px; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; }
  `]
})
export class App {}