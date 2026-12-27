export type Priority = 'low' | 'medium' | 'high';
export class Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}
