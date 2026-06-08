import { Hono } from "hono";
import { Env } from './core-utils';
import type { ApiResponse, Task, Employee } from '@shared/types';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    const getDO = (c: any) => c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
    app.get('/api/dashboard/summary', async (c) => {
        const stub = getDO(c);
        const [kpis, alerts] = await Promise.all([
            stub.getKPIs(),
            stub.getAlerts()
        ]);
        return c.json({ success: true, data: { kpis, alerts } } satisfies ApiResponse<any>);
    });
    app.get('/api/projects', async (c) => {
        const data = await getDO(c).getProjects();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
    app.get('/api/tasks', async (c) => {
        const data = await getDO(c).getTasks();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
    app.patch('/api/tasks/:id', async (c) => {
        const id = c.req.param('id');
        const updates = await c.req.json() as Partial<Task>;
        const data = await getDO(c).updateTask(id, updates);
        return c.json({ success: true, data } satisfies ApiResponse<Task[]>);
    });
    app.post('/api/simulate', async (c) => {
        const data = await getDO(c).simulateActivity();
        return c.json({ success: true, data } satisfies ApiResponse<Task[]>);
    });
    app.get('/api/analytics/teams', async (c) => {
        const stub = getDO(c);
        const [employees, tasks, departments] = await Promise.all([
            stub.getEmployees(),
            stub.getTasks(),
            stub.getDepartments()
        ]);
        // Aggregate stats
        const teamStats = departments.map(d => {
            const deptEmployees = employees.filter(e => e.departmentId === d.id);
            const deptTasks = tasks.filter(t => t.departmentId === d.id);
            const avgProd = deptEmployees.length > 0 
                ? deptEmployees.reduce((acc, curr) => acc + curr.productivityScore, 0) / deptEmployees.length 
                : 0;
            const completionRate = deptTasks.length > 0
                ? (deptTasks.filter(t => t.status === 'Completed').length / deptTasks.length) * 100
                : 0;
            return {
                id: d.id,
                name: d.name,
                avgProductivity: Math.round(avgProd),
                completionRate: Math.round(completionRate),
                taskCount: deptTasks.length
            };
        });
        const topPerformers = [...employees]
            .sort((a, b) => b.productivityScore - a.productivityScore)
            .slice(0, 5);
        return c.json({ 
            success: true, 
            data: { 
                teamStats, 
                topPerformers,
                overallAvgProductivity: Math.round(employees.reduce((acc, e) => acc + e.productivityScore, 0) / employees.length)
            } 
        } satisfies ApiResponse<any>);
    });
    app.get('/api/employees', async (c) => {
        const data = await getDO(c).getEmployees();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
    app.get('/api/departments', async (c) => {
        const data = await getDO(c).getDepartments();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
}