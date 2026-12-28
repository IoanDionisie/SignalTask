export interface Task {
  id: number;
  title: string;
  description: string | null; // Also note: Supabase returns null when empty
  priority: 'low' | 'medium' | 'high'; // <-- Change from 'string' to this union type
  completed: boolean;
  created_at?: string;
  user_id?: string;
  position?: number;
  project_id: number;
}
