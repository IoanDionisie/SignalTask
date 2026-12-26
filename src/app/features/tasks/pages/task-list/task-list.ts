import { Component, inject, OnInit } from '@angular/core';
import { TaskStore } from '../../services/task.store';

@Component({
  imports: [],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})


export class TaskListComponent implements OnInit {
  store = inject(TaskStore);

  ngOnInit() {
    this.store.loadTasks();
    console.log("tasks from store", this.store.tasks);
  }

  addTask() {
    this.store.addTask("New task random", "high");
  }
}
