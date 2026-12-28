import { Component, inject, OnInit, signal } from '@angular/core';
import { TaskStore } from '../../services/project.store';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})

export class ProjectsComponent implements OnInit {      
    store = inject(TaskStore);
        
    ngOnInit() {
        this.store.loadProjects();
    }

    removeProject(project: Project) {
      //this.store.deleteProject(project.id);
    }

    openEditProjectModal(project: Project) {
      
    }
}