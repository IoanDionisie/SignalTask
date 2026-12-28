import { Injectable, inject } from '@angular/core';
import { SupabaseService } from '../../../core/supabase.service';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectApiService {
    private supabase = inject(SupabaseService).client;

    async getProjects(): Promise<Project[]> {
        const { data, error } = await this.supabase
            .from('projects')
            .select('*')
            .order('created_at', { ascending: true }) // or .order('id', { ascending: true }) if you don't have created_at
        if (error) {
            throw new Error(error.message);
        }

        return (data ?? []) as Project[];
    }

    async createProject( title: string, description = ''): Promise<Project> {
        const { data, error } = await this.supabase
        .from('projects')
        .insert({
            title: title.trim(),
            description: description.trim() || null,
        })
        .select()
        .single();

        if (error) {
        if (error.code === '23505') {
            throw new Error('A Project with this title already exists.');
        }
        throw new Error(error.message);
        }

        return data as Project;
    }

    async updateProject(id: number, changes: Partial<Project>): Promise<Project> {
        const { data, error } = await this.supabase
        .from('tasks')
        .update(changes)
        .eq('id', id)
        .select()
        .single();

        if (error) throw error;
        return data as Project;
    }

    async deleteProject(id: number): Promise<void> {
        const { error } = await this.supabase
        .from('projects')
        .delete()
        .eq('id', id);

        if (error) throw error;
    }
}