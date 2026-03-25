export type TaskStatus = "todo" | "in-progress" | "completed" | "blocked";
export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  department: string;
  tasksAssigned: number;
  tasksCompleted: number;
}

export interface UserSettings {
  name: string;
  email: string;
  role: string;
  notifications: {
    email: boolean;
    push: boolean;
    weekly: boolean;
  };
}
