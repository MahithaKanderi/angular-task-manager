export interface Task {
  id: number;
  title: string;
  completed: boolean;
  description: string;
}
export type TaskStatus = 'all' | 'pending' | 'completed';
