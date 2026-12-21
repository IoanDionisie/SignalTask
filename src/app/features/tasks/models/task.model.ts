export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: string;
  createdAt: Date;
  updatedAt: Date;
}
