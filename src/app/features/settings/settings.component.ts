import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <section class="settings">
      <h1>Settings</h1>
      <p>Manage your application preferences.</p>
    </section>
  `,
  styles: [`
    .settings {
      padding: 1.5rem;
    }

    h1 {
      margin: 0 0 0.75rem;
    }

    p {
      color: #64748b;
    }
  `]
})
export class SettingsComponent {}
