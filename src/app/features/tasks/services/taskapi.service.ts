import { Injectable, inject } from '@angular/core';
import { SupabaseService } from '../../../core/supabase.service';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  private supabase = inject(SupabaseService).client;
async getTasks(): Promise<Task[]> {
  const { data, error } = await this.supabase
    .from('tasks')
    .select('*')
    .order('position', { ascending: true })
    .order('created_at', { ascending: true }) // or .order('id', { ascending: true }) if you don't have created_at
  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Task[];
}

  async createTask( projectId: number | null, title: string, priority: string, description = '', status: string, position: number): Promise<Task> {
    const { data, error } = await this.supabase
      .from('tasks')
      .insert({
        project_id: projectId,
        title: title.trim(),
        description: description.trim() || null,
        priority,
        status,
        position
      })
      .select()
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new Error('A task with this title already exists.');
      }
      throw new Error(error.message);
    }

    return data as Task;
  }

  async updateTask(id: number, changes: Partial<Task>): Promise<Task> {
    const { id: _ignoredId, created_at: _ignoredCreatedAt, ...safeChanges } = changes;

    const { data, error } = await this.supabase
      .from('tasks')
      .update(safeChanges)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as Task;
  }

  async deleteTask(id: number): Promise<void> {
    const { error } = await this.supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }

  async reorderTasks(orderedTasks: Task[]): Promise<void> {
    const updates = orderedTasks.map((task, index) =>
      this.supabase.from('tasks')
      .update({position: index})
      .eq('id', task.id)
    );

    const results = await Promise.all(updates);
    const failed = results.find((res) => res.error);

    if (failed?.error) {
      throw new Error(failed.error.message);
    }
  }
}