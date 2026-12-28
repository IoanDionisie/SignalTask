import { Component, OnInit,  } from '@angular/core';
import { ProjectsComponent } from '../../projects/pages/projects/projects';
import { TaskListComponent } from '../../tasks/pages/task-list/task-list';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
  imports: [ProjectsComponent, TaskListComponent],
})

export class DashboardComponent implements OnInit {

    ngOnInit(): void {
    }

}