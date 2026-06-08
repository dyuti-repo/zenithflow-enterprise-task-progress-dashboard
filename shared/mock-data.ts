import { Project, Task, Employee, Department, KPI, Alert, TaskStatus, Priority } from './types';
import { v4 as uuidv4 } from 'uuid';
const DEPARTMENTS: Department[] = [
  { id: 'dept-1', name: 'Engineering', headId: 'emp-1' },
  { id: 'dept-2', name: 'Product', headId: 'emp-2' },
  { id: 'dept-3', name: 'Design', headId: 'emp-3' },
  { id: 'dept-4', name: 'Marketing', headId: 'emp-4' },
];
const EMPLOYEES: Employee[] = [
  { id: 'emp-1', name: 'Alex Rivera', role: 'Head of Engineering', departmentId: 'dept-1', productivityScore: 94 },
  { id: 'emp-2', name: 'Sarah Chen', role: 'Product Lead', departmentId: 'dept-2', productivityScore: 88 },
  { id: 'emp-3', name: 'Leo Marcus', role: 'Design Director', departmentId: 'dept-3', productivityScore: 91 },
  { id: 'emp-4', name: 'Jordan Hayes', role: 'Marketing Lead', departmentId: 'dept-4', productivityScore: 82 },
  { id: 'emp-5', name: 'Emma Watson', role: 'Senior Developer', departmentId: 'dept-1', productivityScore: 96 },
];
const PROJECTS: Project[] = [
  { 
    id: 'proj-1', 
    name: 'Zenith Core 2.0', 
    description: 'Infrastructure upgrade for high-traffic scalability.', 
    status: 'In Progress', 
    progress: 65, 
    managerId: 'emp-1', 
    startDate: '2024-01-10', 
    endDate: '2024-06-30' 
  },
  { 
    id: 'proj-2', 
    name: 'MarketFlow AI', 
    description: 'Automated trend analysis using proprietary LLMs.', 
    status: 'Pending', 
    progress: 12, 
    managerId: 'emp-2', 
    startDate: '2024-03-15', 
    endDate: '2024-12-01' 
  },
  { 
    id: 'proj-3', 
    name: 'Brand Refresh', 
    description: 'Visual identity overhaul across all platforms.', 
    status: 'Completed', 
    progress: 100, 
    managerId: 'emp-3', 
    startDate: '2023-11-01', 
    endDate: '2024-02-28' 
  },
];
const TASKS: Task[] = [
  { id: 'task-1', title: 'Database Migration', description: 'Move legacy data to the new sharded cluster.', projectId: 'proj-1', assigneeId: 'emp-5', status: 'In Progress', priority: 'Critical', progress: 45, dueDate: '2024-05-15', departmentId: 'dept-1' },
  { id: 'task-2', title: 'API Documentation', description: 'Update Swagger docs for 2.0 endpoints.', projectId: 'proj-1', assigneeId: 'emp-1', status: 'Pending', priority: 'Medium', progress: 0, dueDate: '2024-06-01', departmentId: 'dept-1' },
  { id: 'task-3', title: 'User Interviews', description: 'Gather feedback on the new dashboard prototype.', projectId: 'proj-2', assigneeId: 'emp-2', status: 'In Progress', priority: 'High', progress: 25, dueDate: '2024-04-10', departmentId: 'dept-2' },
  { id: 'task-4', title: 'UI Kit Finalization', description: 'Export all assets for the design system.', projectId: 'proj-3', assigneeId: 'emp-3', status: 'Completed', priority: 'Low', progress: 100, dueDate: '2024-02-20', departmentId: 'dept-3' },
];
const KPIS: KPI[] = [
  { id: 'kpi-1', label: 'Active Projects', value: 12, trend: 8, type: 'tasks', icon: 'Folders' },
  { id: 'kpi-2', label: 'Tasks Completed', value: 142, trend: 12, type: 'completion', icon: 'CheckCircle' },
  { id: 'kpi-3', label: 'Team Productivity', value: '92%', trend: 4, type: 'productivity', icon: 'Zap' },
  { id: 'kpi-4', label: 'Avg. Cycle Time', value: '4.2d', trend: -2, type: 'tasks', icon: 'Clock' },
  { id: 'kpi-5', label: 'Pending Approvals', value: 8, trend: 0, type: 'tasks', icon: 'AlertCircle' },
];
const ALERTS: Alert[] = [
  { id: 'alt-1', title: 'Critical Overdue', message: 'Project "Zenith Core 2.0" database migration is 2 days late.', type: 'error', timestamp: new Date().toISOString(), isRead: false },
  { id: 'alt-2', title: 'New Project Assigned', message: 'You have been added to "MarketFlow AI" as a reviewer.', type: 'info', timestamp: new Date().toISOString(), isRead: false },
  { id: 'alt-3', title: 'Productivity Peak', message: 'Engineering team hit a record 96% productivity score this week!', type: 'success', timestamp: new Date().toISOString(), isRead: true },
];
export const MOCK_DATA = {
  projects: PROJECTS,
  tasks: TASKS,
  employees: EMPLOYEES,
  departments: DEPARTMENTS,
  kpis: KPIS,
  alerts: ALERTS,
};