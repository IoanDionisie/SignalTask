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
    .order('created_at', { ascending: true }); // or .order('id', { ascending: true }) if you don't have created_at

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Task[];
}

  async createTask( title: string, priority: string, description = ''): Promise<Task> {
    const { data, error } = await this.supabase
      .from('tasks')
      .insert({
        title: title.trim(),
        description: description.trim() || null,
        priority,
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
    const { data, error } = await this.supabase
      .from('tasks')
      .update(changes)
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
}