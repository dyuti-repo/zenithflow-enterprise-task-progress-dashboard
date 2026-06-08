import { DurableObject } from "cloudflare:workers";
import { MOCK_DATA } from '@shared/mock-data';
import type { Project, Task, Employee, Department, KPI, Alert } from '@shared/types';
export class GlobalDurableObject extends DurableObject {
    async initializeIfEmpty() {
        const initialized = await this.ctx.storage.get("initialized");
        if (!initialized) {
            await this.ctx.storage.put("projects", MOCK_DATA.projects);
            await this.ctx.storage.put("tasks", MOCK_DATA.tasks);
            await this.ctx.storage.put("employees", MOCK_DATA.employees);
            await this.ctx.storage.put("departments", MOCK_DATA.departments);
            await this.ctx.storage.put("kpis", MOCK_DATA.kpis);
            await this.ctx.storage.put("alerts", MOCK_DATA.alerts);
            await this.ctx.storage.put("initialized", true);
        }
    }
    async getProjects(): Promise<Project[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("projects")) || [];
    }
    async getTasks(): Promise<Task[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("tasks")) || [];
    }
    async getEmployees(): Promise<Employee[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("employees")) || [];
    }
    async getDepartments(): Promise<Department[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("departments")) || [];
    }
    async getKPIs(): Promise<KPI[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("kpis")) || [];
    }
    async getAlerts(): Promise<Alert[]> {
        await this.initializeIfEmpty();
        return (await this.ctx.storage.get("alerts")) || [];
    }
    async updateTask(taskId: string, updates: Partial<Task>): Promise<Task[]> {
        const tasks = await this.getTasks();
        const updated = tasks.map(t => t.id === taskId ? { ...t, ...updates } : t);
        await this.ctx.storage.put("tasks", updated);
        return updated;
    }
    async simulateActivity(): Promise<Task[]> {
        const tasks = await this.getTasks();
        const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
        const pendingTasks = tasks.filter(t => t.status === 'Pending');
        const updated = tasks.map(t => {
            // Randomly update 1-3 tasks
            const shouldUpdate = Math.random() > 0.7;
            if (!shouldUpdate) return t;
            if (t.status === 'In Progress') {
                const increment = Math.floor(Math.random() * 4) + 2; // 2-5%
                const newProgress = Math.min(100, t.progress + increment);
                return {
                    ...t,
                    progress: newProgress,
                    status: newProgress === 100 ? 'Completed' : 'In Progress'
                };
            }
            if (t.status === 'Pending' && Math.random() > 0.9) {
                return { ...t, status: 'In Progress', progress: 5 };
            }
            return t;
        });
        await this.ctx.storage.put("tasks", updated);
        return updated;
    }
}