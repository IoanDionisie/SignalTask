// src/app/shared/components/toast-container.component.ts
import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  templateUrl: './toast-container.html',
  styleUrl: './toast-container.scss',
})

export class ToastContainerComponent {
  protected readonly notificationService = inject(NotificationService);
}