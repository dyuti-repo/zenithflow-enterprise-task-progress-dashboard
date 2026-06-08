import React, { useState, useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { TaskTable } from '@/components/tasks/TaskTable';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Download, Plus, Zap, Filter } from 'lucide-react';
import { ApiResponse, Task, TaskStatus } from '@shared/types';
import { motion } from 'framer-motion';
import { exportToExcel, exportToCSV } from '@/lib/export-utils';
import { toast } from 'sonner';
const STATUS_FILTERS: (TaskStatus | 'All')[] = ['All', 'Pending', 'In Progress', 'Completed', 'Overdue'];
export default function TasksPage() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'All'>('All');
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const res = await fetch('/api/tasks');
      const json = await res.json() as ApiResponse<Task[]>;
      return json.data || [];
    }
  });
  // Simulation Polling
  useEffect(() => {
    let interval: any;
    if (isSimulating) {
      interval = setInterval(async () => {
        try {
          const res = await fetch('/api/simulate', { method: 'POST' });
          const json = await res.json() as ApiResponse<Task[]>;
          if (json.success && json.data) {
            queryClient.setQueryData(['tasks'], json.data);
          }
        } catch (error) {
          console.error("Simulation failed:", error);
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSimulating, queryClient]);
  const filteredTasks = data?.filter(t => statusFilter === 'All' || t.status === statusFilter) || [];
  const handleExport = (type: 'excel' | 'csv') => {
    if (type === 'excel') exportToExcel(filteredTasks, 'ZenithFlow_Tasks');
    else exportToCSV(filteredTasks, 'ZenithFlow_Tasks');
    toast.success(`${type.toUpperCase()} Export Started`);
  };
  return (
    <AppLayout container>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-extrabold tracking-tight"
            >
              Task <span className="text-gradient">Management</span>
            </motion.h1>
            <p className="text-muted-foreground">
              Monitor and update enterprise-wide task status in real-time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 bg-accent/30 p-2 rounded-xl border border-white/10">
            <div className="flex items-center space-x-2 px-3 border-r pr-4">
              <Zap className={isSimulating ? "h-4 w-4 text-amber-500 fill-amber-500 animate-pulse" : "h-4 w-4 text-muted-foreground"} />
              <Label htmlFor="simulation" className="text-xs font-bold uppercase tracking-tight">Live Simulation</Label>
              <Switch id="simulation" checked={isSimulating} onCheckedChange={setIsSimulating} />
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => handleExport('csv')} className="text-xs h-8">CSV</Button>
              <Button variant="ghost" size="sm" onClick={() => handleExport('excel')} className="text-xs h-8">Excel</Button>
              <Button className="btn-gradient gap-2 h-8 text-xs">
                <Plus className="h-3.5 w-3.5" /> New Task
              </Button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <Filter className="h-4 w-4 text-muted-foreground shrink-0 mr-2" />
          {STATUS_FILTERS.map(status => (
            <Button
              key={status}
              variant={statusFilter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter(status)}
              className="rounded-full text-xs font-semibold px-4"
            >
              {status}
            </Button>
          ))}
        </div>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-[500px] w-full rounded-2xl" />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <TaskTable tasks={filteredTasks} />
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}