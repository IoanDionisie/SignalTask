// src/app/core/services/notification.service.ts
import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
  duration: number;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _toasts = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();
  private counter = 0;

  showSuccess(message: string, duration = 3000): void {
    this.add(message, 'success', duration);
  }

  showError(message: string, duration = 5000): void {
    this.add(message, 'error', duration);
  }

  remove(id: number): void {
    this._toasts.update((current) => current.filter((t) => t.id !== id));
  }

  private add(message: string, type: 'success' | 'error', duration: number): void {
    const id = ++this.counter;
    this._toasts.update((current) => [...current, { id, message, type, duration }]);

    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }
}