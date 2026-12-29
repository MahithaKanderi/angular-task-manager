import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Task } from '../models/task';

interface ApiTodo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  getTasks(): Observable<ApiTodo[]> {
    return this.http.get<ApiTodo[]>(`${this.apiUrl}?_limit=8`).pipe(
      catchError(error => {
        console.error('Could not load tasks:', error);
        return throwError(() => new Error('Tasks could not be loaded. Check your internet connection and try again.'));
      })
    );
  }

  addTask(task: Pick<Task, 'title' | 'description'>): Observable<ApiTodo> {
    return this.http.post<ApiTodo>(this.apiUrl, {
      title: task.title,
      completed: false,
      userId: 1
    }).pipe(
      catchError(error => {
        console.error('Could not add task:', error);
        return throwError(() => new Error('Task could not be added. Please try again.'));
      })
    );
  }
}
