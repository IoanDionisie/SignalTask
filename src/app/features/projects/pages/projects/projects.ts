import { Component, inject, OnInit, signal } from '@angular/core';
import { ProjectStore } from '../../services/project.store';
import { Project } from '../../models/project.model';
import { MatDialog } from '@angular/material/dialog';
import { DeleteConfirmationDialog } from '../../../../shared/components/delete-confirmation-modal';

@Component({
  selector: 'app-projects',
  standalone: true,
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})

export class ProjectsComponent implements OnInit {      
    store = inject(ProjectStore);
      readonly dialog = inject(MatDialog);
      
    ngOnInit() {
        this.store.loadProjects();
    }

    async handleCreateProject(projectData: Project): Promise<void> {
        // if (this.submitting()) return;
    
        // // 1. Check for duplicate title before calling the store
        // const isDuplicate = this.store.tasks().some(
        //   t => t.title.trim().toLowerCase() === taskData.title.toLowerCase()
        // );
        // if (isDuplicate) {
        //   this.modalError.set('A task with this title already exists.');
        //   return;
        // }
    
        // this.submitting.set(true);
        // this.modalError.set('');
    
        // try {
        //   // Update this call if your store.addTask also accepts taskData.description
        //   await this.store.addTask(taskData.title, taskData.priority, taskData.description);
        //   this.isAddModalOpen.set(false);
        // } catch (error) {
        //   this.modalError.set(
        //     error instanceof Error ? error.message : 'Unable to create task.'
        //   );
        // } finally {
        //   this.submitting.set(false);
        // }
    }

    removeProject(project: Project) {
        if (project && project.id != null) {
          const dialogRef = this.dialog.open(DeleteConfirmationDialog, {data: 'project'});
          dialogRef.afterClosed().subscribe(result => {
            if (result == true) {
             this.store.deleteProject(project.id);
            }
          });
        }
    }

    openEditProjectModal(project: Project) {
      
    }
}