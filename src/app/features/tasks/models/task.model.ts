export type TaskStatus = 'Defined' | 'In Progress' | 'Completed';

export interface Task {
  id: number;
  title: string;
  description: string | null; // Also note: Supabase returns null when empty
  priority: 'low' | 'medium' | 'high'; // <-- Change from 'string' to this union type
  status: TaskStatus;
  created_at?: string;
  user_id?: string;
  position?: number;
  project_id: number;
  is_epic?: boolean;
  parent_task_id?: number | null;
}
