import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskStatus } from '../../models/task.model';
import { MatDialog } from '@angular/material/dialog';
import { DeleteConfirmationDialog } from '../../../../shared/components/delete-confirmation/delete-confirmation-modal';
import { NotificationService } from '../../../../services/notification.service';
import { NOTIFICATION_MESSAGES } from '../../../../core/constants/notification-messages';

export interface TaskFormValue {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: TaskStatus;
  completed?: boolean;
}

@Component({
  selector: 'app-task-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-modal.html',
  styleUrl: './task-form-modal.scss',
})
export class TaskFormModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly notifications = inject(NotificationService);

  // Customizable inputs
  readonly heading = input('New Task');
  readonly submitLabel = input('Create Task');
  readonly initialValue = input<Partial<Task> | null>(null);
  readonly submitting = input(false);
  readonly errorMessage = input('');

  // Events emitted to parent
  readonly save = output<TaskFormValue>();
  readonly cancel = output<void>();
  readonly removeTask = output<Partial<Task> | null>();
  readonly dialog = inject(MatDialog);

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: [''],
    priority: ['medium' as 'low' | 'medium' | 'high', Validators.required],
    status: ['Defined' as TaskStatus, Validators.required],
  });

  constructor() {
    effect(() => {
      const value = this.initialValue();
      this.form.reset({
        title: value?.title ?? '',
        description: value?.description ?? '',
        priority: value?.priority ?? 'medium',
        status: value?.status ?? 'Defined',
      });
    });
  }

  onSubmit(): void {
    if (this.form.invalid || this.submitting()) return;
    const raw = this.form.getRawValue();
    const trimmedTitle = raw.title.trim();
    if (!trimmedTitle) return;

    this.save.emit({
      title: trimmedTitle,
      description: raw.description.trim(),
      priority: raw.priority,
      status: raw.status
    });
  }

  onRemove(): void {
    const task = this.initialValue();
    if (task && task.id != null) {
      const dialogRef = this.dialog.open(DeleteConfirmationDialog, {data: 'task'});
      dialogRef.afterClosed().subscribe(result => {
        if (result == true) {
          this.removeTask.emit(task);
        }
      });
    }
  }
}