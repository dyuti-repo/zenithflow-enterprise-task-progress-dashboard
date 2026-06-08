import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { TaskTable } from '@/components/tasks/TaskTable';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Download, Plus } from 'lucide-react';
import { ApiResponse, Task } from '@shared/types';
import { motion } from 'framer-motion';
export default function TasksPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const res = await fetch('/api/tasks');
      const json = await res.json() as ApiResponse<Task[]>;
      return json.data || [];
    }
  });
  return (
    <AppLayout container>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button className="btn-gradient gap-2">
              <Plus className="h-4 w-4" /> New Task
            </Button>
          </div>
        </div>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-[400px] w-full rounded-xl" />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <TaskTable tasks={data || []} />
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}