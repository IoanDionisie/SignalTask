import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../models/task.model';

export interface TaskFormValue {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  completed?: boolean;
}

@Component({
  selector: 'app-task-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form-modal.html',
  styleUrl: './task-form-modal.scss',
})

export class TaskFormModalComponent {

    private readonly fb = inject(FormBuilder);

    // Customizable inputs
    readonly heading = input('New Task');
    readonly submitLabel = input('Create Task');
    readonly initialValue = input<Partial<Task> | null>(null);
    readonly submitting = input(false);
    readonly errorMessage = input('');

    // Events emmited to parent 
    readonly save = output<TaskFormValue>();
    readonly cancel = output<void>();

    readonly form = this.fb.nonNullable.group({
        title: ['', [Validators.required, Validators.maxLength(120)]],
        description: [''],
        priority: ['medium' as 'low' | 'medium' | 'high', Validators.required], 
        completed: ['']
    });

    constructor() {
        // Automatically populate or reset the form whenever initialValue changes
        effect(() => {
            const value = this.initialValue();
            this.form.reset({
                title: value?.title ?? '',
                description: value?.description ?? '',
                priority: value?.priority ?? 'medium',
                completed: value?.completed  == true ? 'Completed' : 'In Progress'
            })
        })
    }

      onSubmit(): void {
        if (this.form.invalid || this.submitting()) return;

        const raw = this.form.getRawValue();
        const trimmedTitle = raw.title.trim();
        if (!trimmedTitle) return;

        this.save.emit({
            title: trimmedTitle,
            description: raw.description.trim(),
            priority: raw.priority,
        });
    }
}