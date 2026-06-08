import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ExecutiveSummary } from '@/components/dashboard/ExecutiveSummary';
import { TaskStatusCharts } from '@/components/dashboard/TaskStatusCharts';
import { AlertsPanel } from '@/components/dashboard/AlertsPanel';
import { motion } from 'framer-motion';
export function HomePage() {
  return (
    <AppLayout container>
      <div className="space-y-12">
        <header className="space-y-2">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            Executive <span className="text-gradient">Dashboard</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Monitoring 12 active projects and 142 tasks across 4 departments.
          </motion.p>
        </header>
        <section>
          <ExecutiveSummary />
        </section>
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Performance Analytics</h2>
          </div>
          <TaskStatusCharts />
        </section>
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <AlertsPanel />
          </div>
          <div className="glass-card mt-12 p-8 rounded-xl flex flex-col items-center justify-center text-center space-y-4">
             <div className="h-16 w-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
               <motion.div 
                 animate={{ scale: [1, 1.1, 1] }} 
                 transition={{ repeat: Infinity, duration: 2 }}
               >
                 <div className="h-8 w-8 rounded-full bg-indigo-500 shadow-glow" />
               </motion.div>
             </div>
             <h3 className="text-xl font-bold">Quick Report</h3>
             <p className="text-muted-foreground text-sm max-w-[200px]">
               Generate a performance snapshot for your upcoming executive sync.
             </p>
             <button className="btn-gradient w-full py-3">Download PDF</button>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}