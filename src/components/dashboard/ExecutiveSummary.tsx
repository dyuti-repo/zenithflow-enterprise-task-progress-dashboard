import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { KPICard } from '@/components/ui/kpi-card';
import { Skeleton } from '@/components/ui/skeleton';
export function ExecutiveSummary() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const res = await fetch('/api/dashboard/summary');
      const json = await res.json();
      return json.data;
    },
    // We poll more frequently here to catch simulation updates from the backend
    refetchInterval: 5000,
  });
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-xl" />
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
      {data?.kpis?.map((kpi: any, idx: number) => (
        <KPICard
          key={kpi.id}
          title={kpi.label}
          value={kpi.value}
          iconName={kpi.icon}
          trend={kpi.trend}
          index={idx}
        />
      ))}
    </div>
  );
}