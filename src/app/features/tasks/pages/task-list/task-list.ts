import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TaskStore } from '../../services/task.store';
import { TaskFormModalComponent, TaskFormValue } from '../../components/task-form-modal/task-form-modal';
import { Task } from '../../models/task.model';
import {CdkDragDrop, DragDropModule, moveItemInArray} from '@angular/cdk/drag-drop';

@Component({
  imports: [TaskFormModalComponent, DragDropModule],
  selector: 'app-task-list',
  standalone: true,
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})

export class TaskListComponent implements OnInit {
  readonly modalError = signal('');
  readonly submitting = signal(false);
  readonly isAddModalOpen = signal(false);
  readonly isEditModalOpen = signal(false);
  readonly tasksCompletedVisible = signal(false);
  readonly taskToEdit = signal<Task | null>(null);
  
  store = inject(TaskStore);

  ngOnInit() {
    this.store.loadTasks();
  }

  readonly filteredTasks = computed(() => {
    console.log("completed", this.tasksCompletedVisible());
    const showCompleted = this.tasksCompletedVisible();
    return this.store.tasks().filter((task) => task.completed === this.tasksCompletedVisible())
  })

  openAddModal() {
    this.modalError.set('');
    this.isAddModalOpen.set(true);
  }

  closeAddModal() {
    if (this.submitting()) return;
    this.isAddModalOpen.set(false);
  }

  removeTask(task: Task) {
    this.store.removeTask(task.id)
  }

  finishTask(task: Task) {
    const finishedTask = {
      ...task,
      completed: true
    }

    this.store.toggleTaskStatus(task.id, finishedTask);
  }

  openEditTaskModal(task: Task) {
    this.modalError.set('');
    this.isEditModalOpen.set(true);
    this.taskToEdit.set(task);
  }

  closeEditTaskModal() {
    if (this.submitting()) return;
    this.isEditModalOpen.set(false);
    this.taskToEdit.set(null);
  }

  async handleCreateTask(taskData: TaskFormValue): Promise<void> {
    if (this.submitting()) return;

    // 1. Check for duplicate title before calling the store
    const isDuplicate = this.store.tasks().some(
      t => t.title.trim().toLowerCase() === taskData.title.toLowerCase()
    );
    if (isDuplicate) {
      this.modalError.set('A task with this title already exists.');
      return;
    }

    this.submitting.set(true);
    this.modalError.set('');

    try {
      // Update this call if your store.addTask also accepts taskData.description
      await this.store.addTask(taskData.title, taskData.priority, taskData.description);
      this.isAddModalOpen.set(false);
    } catch (error) {
      this.modalError.set(
        error instanceof Error ? error.message : 'Unable to create task.'
      );
    } finally {
      this.submitting.set(false);
    }
  }

  async handleEditTask(taskData: TaskFormValue): Promise<void> {
    if (this.submitting()) return;  

    const editingTask = this.taskToEdit();
    if (!editingTask) return;

    this.submitting.set(true);
    this.modalError.set('');
    
    try {
      // Update this call if your store.addTask also accepts taskData.description
      await this.store.editTask(editingTask.id, taskData);
      this.isEditModalOpen.set(false);
    } catch (error) {
      this.modalError.set(
        error instanceof Error ? error.message : 'Unable to create task.'
      );
    } finally {
      this.submitting.set(false);
    }
  }

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousIndex === event.currentIndex) return;

    const updatedTasks = [...this.store.tasks()];
    moveItemInArray(updatedTasks, event.previousIndex, event.currentIndex);
    this.store.reorderTasks(updatedTasks);
  }
}