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
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as Task[];
  }

  async createTask(title: string, priority: Task['priority']): Promise<Task> {
    const { data: { user }, error } = await this.supabase.auth.getUser();
    if (error) throw error;
    if (!user) throw new Error('You must be signed in to create a task');

    const { data, error: insertError } = await this.supabase
      .from('tasks')
      .insert({ title, priority, user_id: user.id })
      .select()
      .single();

    if (insertError) throw insertError;
    return data;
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