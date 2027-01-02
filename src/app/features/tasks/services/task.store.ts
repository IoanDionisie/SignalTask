import { Injectable, inject, signal, computed } from '@angular/core';
import { TaskApiService } from './taskapi.service';
import { Task, TaskStatus } from '../models/task.model';
import { TaskFormValue } from '../components/task-form-modal/task-form-modal';
import { ProjectStore } from '../../projects/services/project.store';
import { NotificationService } from '../../../services/notification.service';
import { NOTIFICATION_MESSAGES } from '../../../core/constants/notification-messages';

@Injectable({ providedIn: 'root' })
export class TaskStore {

  private api = inject(TaskApiService);
  private projectStore = inject(ProjectStore);
  private notifications = inject(NotificationService);

  // State signals
  private tasksState = signal<Task[]>([]);
  private loadingState = signal<boolean>(false);

  // Public read-only signals
  readonly tasks = this.tasksState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly pendingCount = computed(() => this.tasksState().filter((t) => t.status !== 'Completed').length);

  async loadTasks(): Promise<void> {
    this.loadingState.set(true);
    try {
      const tasks = await this.api.getTasks();
      this.tasksState.set(tasks);
    } finally {
      this.loadingState.set(false);
    }
  }

 // 1. In TaskStore (task.store.ts)
async addTask(
  title: string,
  priority: 'low' | 'medium' | 'high',
  description = '',
  status = 'Defined'
): Promise<void> {
  const projectId = this.projectStore.activeProjectId();
  // Calculate the next position at the end of the list
  const nextPosition = this.tasksState().length;

  const newTask = await this.api.createTask(
    projectId,
    title,
    priority,
    description,
    status,
    nextPosition
  );

  this.tasksState.update((current) => [...current, newTask]);
  this.notifications.showSuccess(NOTIFICATION_MESSAGES.TASK.CREATED);
}

  async toggleTask(task: Task): Promise<void> {
    const nextStatus: TaskStatus =
      task.status === 'Completed' ? 'Defined' : 'Completed';

    const updated = await this.api.updateTask(task.id, {
      status: nextStatus,
    });

    this.tasksState.update((tasks) =>
      tasks.map((t) => (t.id === updated.id ? updated : t))
    );
  }

  async editTask(id: number, task: TaskFormValue): Promise<void> {
    const editedTask = await this.api.updateTask(id, task);

    this.tasksState.update(tasks =>
      tasks.map(t => (t.id === editedTask.id ? editedTask : t))
    );
    this.notifications.showSuccess(NOTIFICATION_MESSAGES.TASK.UPDATED);
  }

  async toggleTaskStatus(id: number, task: Task): Promise<void> {
    const editedTask = await this.api.updateTask(id, task);

    this.tasksState.update(tasks =>
      tasks.map(t => (t.id === editedTask.id ? editedTask : t))
    );
  }

  async removeTask(id: number): Promise<void> {
    await this.api.deleteTask(id);
    this.tasksState.update(tasks => tasks.filter(t => t.id !== id));
    this.notifications.showSuccess(NOTIFICATION_MESSAGES.TASK.DELETED);
  }

  async reorderTasks(updatedTasks: Task[]) {
    const previousTasks = this.tasksState();

    const reorderedWithPositions = updatedTasks.map((task, index) => ({
      ...task, index
    }));

    this.tasksState.set(reorderedWithPositions);

    try {
      await this.api.reorderTasks(reorderedWithPositions);
    } catch (error) {
      this.tasksState.set(previousTasks);
      throw error;
    }
  }
}