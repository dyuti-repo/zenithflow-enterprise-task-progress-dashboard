import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { EmployeeLeaderboard } from '@/components/performance/EmployeeLeaderboard';
import { DepartmentStats } from '@/components/performance/DepartmentStats';
import { KPICard } from '@/components/ui/kpi-card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Download, FileText, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { exportToPDF } from '@/lib/export-utils';
import { toast } from 'sonner';
export default function PerformancePage() {
  const { data, isLoading } = useQuery({
    queryKey: ['team-analytics'],
    queryFn: async () => {
      const res = await fetch('/api/analytics/teams');
      const json = await res.json();
      return json.data;
    },
    refetchInterval: 10000,
  });
  const handleExport = async () => {
    toast.promise(exportToPDF('performance-content', 'TeamPerformance_Report'), {
      loading: 'Generating enterprise PDF report...',
      success: 'Report downloaded successfully',
      error: 'Failed to generate report'
    });
  };
  return (
    <AppLayout container>
      <div id="performance-content" className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl font-extrabold tracking-tight"
            >
              Team <span className="text-gradient">Performance</span>
            </motion.h1>
            <p className="text-muted-foreground text-lg">
              Benchmarking productivity across 4 departments and {data?.topPerformers?.length || 0}+ staff.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 bg-background/50">
              <Share2 className="h-4 w-4" /> Share
            </Button>
            <Button onClick={handleExport} className="btn-gradient gap-2">
              <Download className="h-4 w-4" /> Export Report
            </Button>
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <KPICard 
              title="Avg Productivity" 
              value={`${data?.overallAvgProductivity}%`} 
              iconName="Zap" 
              trend={4.2} 
              index={0}
            />
            <KPICard 
              title="Top Department" 
              value={data?.teamStats[0]?.name || "N/A"} 
              iconName="Trophy" 
              trend={2.1} 
              index={1}
            />
            <KPICard 
              title="Target Completion" 
              value="92%" 
              iconName="Target" 
              trend={-0.5} 
              index={2}
            />
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            {isLoading ? <Skeleton className="h-[600px] rounded-2xl" /> : <EmployeeLeaderboard employees={data?.topPerformers || []} />}
          </div>
          <div className="lg:col-span-2 space-y-8">
            {isLoading ? <Skeleton className="h-[600px] rounded-2xl" /> : <DepartmentStats teamStats={data?.teamStats || []} />}
            <div className="glass-card p-8 rounded-2xl border-indigo-500/10 flex items-center gap-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">Executive Summary for Q2</h3>
                <p className="text-sm text-muted-foreground">Engineering output is up 12% following the Zenith 2.0 release.</p>
              </div>
              <Button variant="link" className="text-primary font-bold">Review Notes</Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}