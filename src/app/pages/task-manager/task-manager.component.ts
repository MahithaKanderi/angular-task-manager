import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import {
  BehaviorSubject,
  Subject,
  combineLatest,
  filter,
  map,
  shareReplay,
  switchMap,
  catchError,
  of
} from 'rxjs';

import { Task, TaskStatus } from '../../models/task';
import { TaskService } from '../../services/task.service';

function minimumTitleLength(
  control: AbstractControl
): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  return value.length >= 5 ? null : { minTitleLength: true };
}

@Component({
  selector: 'app-task-manager',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-manager.component.html',
  styleUrl: './task-manager.component.css'
})
export class TaskManagerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);

  private refreshTasks = new Subject<void>();
  private statusSubject = new BehaviorSubject<TaskStatus>('all');
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  tasks$ = this.tasksSubject.asObservable();
  status$ = this.statusSubject.asObservable();

  loadedTasks$ = this.refreshTasks.pipe(
    switchMap(() =>
      this.taskService.getTasks().pipe(
        map(apiTasks =>
          apiTasks.map(item => ({
            id: item.id,
            title: item.title,
            completed: item.completed,
            description: `Task created for user ${item.userId}`
          }))
        ),
        catchError(error => {
          this.errorMessage = error.message;
          return of([] as Task[]);
        })
      )
    ),
    shareReplay(1)
  );

  filteredTasks$ = combineLatest([
    this.tasks$,
    this.status$
  ]).pipe(
    filter(([tasks, status]) => Array.isArray(tasks) && !!status),
    map(([tasks, status]) => {
      if (status === 'pending') {
        return tasks.filter(task => !task.completed);
      }

      if (status === 'completed') {
        return tasks.filter(task => task.completed);
      }

      return tasks;
    })
  );

  taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, minimumTitleLength]],
    description: ['']
  });

  errorMessage = '';
  successMessage = '';
  isSubmitting = false;
  activeStatus: TaskStatus = 'all';

  ngOnInit(): void {
    this.loadedTasks$.subscribe(tasks => {
      this.tasksSubject.next(tasks);

      if (!this.errorMessage) {
        this.errorMessage = '';
      }
    });

    this.refreshTasks.next();
  }

  setStatus(status: TaskStatus): void {
    this.activeStatus = status;
    this.statusSubject.next(status);
  }

  addTask(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const value = this.taskForm.getRawValue();

    this.taskService.addTask(value).subscribe({
      next: response => {
        const newTask: Task = {
          id: response.id || Date.now(),
          title: value.title.trim(),
          description:
            value.description.trim() || 'No description added.',
          completed: false
        };

        this.tasksSubject.next([
          newTask,
          ...this.tasksSubject.value
        ]);

        this.taskForm.reset({
          title: '',
          description: ''
        });

        this.successMessage = 'Your task has been added!';
        this.isSubmitting = false;
      },

      error: error => {
        this.errorMessage = error.message;
        this.isSubmitting = false;
      }
    });
  }

  toggleTask(task: Task): void {
    this.tasksSubject.next(
      this.tasksSubject.value.map(item =>
        item.id === task.id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // DELETE TASK FEATURE
  deleteTask(task: Task): void {
    this.tasksSubject.next(
      this.tasksSubject.value.filter(
        item => item.id !== task.id
      )
    );

    this.successMessage = 'Task deleted successfully!';
    this.errorMessage = '';
  }

  countPending(): number {
    return this.tasksSubject.value.filter(
      task => !task.completed
    ).length;
  }

  countCompleted(): number {
    return this.tasksSubject.value.filter(
      task => task.completed
    ).length;
  }

  get titleControl() {
    return this.taskForm.controls.title;
  }

  retry(): void {
    this.errorMessage = '';
    this.refreshTasks.next();
  }
}