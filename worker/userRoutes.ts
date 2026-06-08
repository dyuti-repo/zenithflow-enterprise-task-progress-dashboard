import { Hono } from "hono";
import { Env } from './core-utils';
import type { ApiResponse, Task } from '@shared/types';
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
    app.get('/api/employees', async (c) => {
        const data = await getDO(c).getEmployees();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
    app.get('/api/departments', async (c) => {
        const data = await getDO(c).getDepartments();
        return c.json({ success: true, data } satisfies ApiResponse<any>);
    });
}