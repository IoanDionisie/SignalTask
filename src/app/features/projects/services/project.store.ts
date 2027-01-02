import { Injectable, inject, signal, computed } from '@angular/core';
import { ProjectApiService } from './project.api';
import { Project } from '../models/project.model';
import { NotificationService } from '../../../services/notification.service';
import { NOTIFICATION_MESSAGES } from '../../../core/constants/notification-messages';

@Injectable({ providedIn: 'root' })
export class ProjectStore {
    private api = inject(ProjectApiService);
    private notifications = inject(NotificationService);

    // State signals
    private projectsState = signal<Project[]>([]);
    private loadingState = signal<boolean>(false);

    private _activeProjectId = signal<number | null>(null);

    // Public read-only signals
    readonly projects = this.projectsState.asReadonly();
    readonly loading = this.loadingState.asReadonly();
    readonly pendingCount = computed(() => this.projectsState().filter(t => !t.completed).length);
    readonly activeProject = computed(() => this.projectsState().find(proj => proj.id === this.activeProjectId()) ?? null);

    readonly activeProjectId = this._activeProjectId.asReadonly();

    async loadProjects(): Promise<void> {
        this.loadingState.set(true);
        try {
            const projects = await this.api.getProjects();
            this.projectsState.set(projects);

            if (projects.length > 0 && this.activeProjectId() === null) {
                this._activeProjectId.set(projects[0].id);
            }
        } finally {
            this.loadingState.set(false);
        }
    }

    async addProject(title: string, description = ''): Promise<void> {
        const newProject = await this.api.createProject(title, description);
        this.projectsState.update(current => [...current, newProject]);
        this._activeProjectId.set(newProject.id);
        this.notifications.showSuccess(NOTIFICATION_MESSAGES.PROJECT.CREATED);
    }

    async editProject(id: number, project: Project): Promise<void> {
        const editedProject = await this.api.updateProject(id, project);

        this.projectsState.update(projects =>
        projects.map(p => (p.id === editedProject.id ? editedProject : p))
        );
        this.notifications.showSuccess(NOTIFICATION_MESSAGES.PROJECT.UPDATED);
    }

    async deleteProject(id: number): Promise<void> {
        await this.api.deleteProject(id);
        this.projectsState.update(projects => projects.filter(p => p.id !== id));

        if (this.activeProjectId() === id) {
            const remaining = this.projectsState();
            this._activeProjectId.set(remaining.length > 0 ? remaining[0].id : null);
        }
        this.notifications.showSuccess(NOTIFICATION_MESSAGES.PROJECT.DELETED);
    }
}