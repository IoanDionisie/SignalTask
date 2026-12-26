import { Injectable, inject, signal, computed } from '@angular/core';
import { TaskApiService } from './taskapi.service';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private api = inject(TaskApiService);

  // State signals
  private tasksState = signal<Task[]>([]);
  private loadingState = signal<boolean>(false);

  // Public read-only signals
  readonly tasks = this.tasksState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly pendingCount = computed(() => this.tasksState().filter(t => !t.completed).length);

  async loadTasks(): Promise<void> {
    this.loadingState.set(true);
    try {
      const tasks = await this.api.getTasks();
      this.tasksState.set(tasks);
    } finally {
      this.loadingState.set(false);
    }
  }

 async addTask(title: string, priority: 'low' | 'medium' | 'high', description = ''): Promise<void> {
  const newTask = await this.api.createTask(title, priority, description);
  this.tasksState.update(current => [...current, newTask]);
}
  async toggleTask(task: Task): Promise<void> {
    const updated = await this.api.updateTask(task.id, { completed: !task.completed });
    this.tasksState.update(tasks =>
      tasks.map(t => (t.id === updated.id ? updated : t))
    );
  }

  async removeTask(id: number): Promise<void> {
    await this.api.deleteTask(id);
    this.tasksState.update(tasks => tasks.filter(t => t.id !== id));
  }
}