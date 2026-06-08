export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Overdue';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export interface Employee {
  id: string;
  name: string;
  role: string;
  departmentId: string;
  avatarUrl?: string;
  productivityScore: number;
}
export interface Department {
  id: string;
  name: string;
  headId: string;
}
export interface Project {
  id: string;
  name: string;
  description: string;
  status: TaskStatus;
  progress: number;
  managerId: string;
  startDate: string;
  endDate: string;
}
export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assigneeId: string;
  status: TaskStatus;
  priority: Priority;
  progress: number;
  dueDate: string;
  departmentId: string;
}
export interface KPI {
  id: string;
  label: string;
  value: string | number;
  trend: number; // percentage change
  type: 'tasks' | 'revenue' | 'productivity' | 'completion';
  icon: string;
}
export interface Alert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  isRead: boolean;
}
export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}