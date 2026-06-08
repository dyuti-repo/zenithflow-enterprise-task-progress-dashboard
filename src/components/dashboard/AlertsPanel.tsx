import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Bell, AlertTriangle, Info, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';
export function AlertsPanel() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: async () => {
      const res = await fetch('/api/dashboard/summary');
      const json = await res.json();
      return json.data;
    }
  });
  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertTriangle className="h-4 w-4 text-danger" />;
      case 'warning': return <Clock className="h-4 w-4 text-warning" />;
      case 'success': return <CheckCircle2 className="h-4 w-4 text-success" />;
      default: return <Info className="h-4 w-4 text-indigo-500" />;
    }
  };
  if (isLoading) return null;
  return (
    <Card className="glass-card mt-12">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-indigo-500" />
          <CardTitle className="text-xl font-bold">Recent Alerts</CardTitle>
        </div>
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Real-time</span>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        {data?.alerts?.map((alert: any, idx: number) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + idx * 0.1 }}
          >
            <Alert className={alert.isRead ? 'opacity-60 grayscale-[0.5]' : ''}>
              {getAlertIcon(alert.type)}
              <AlertTitle className="flex items-center justify-between font-bold">
                {alert.title}
                <span className="text-[10px] font-normal text-muted-foreground">
                  {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                </span>
              </AlertTitle>
              <AlertDescription className="text-sm mt-1">
                {alert.message}
              </AlertDescription>
            </Alert>
          </motion.div>
        ))}
        {(!data?.alerts || data.alerts.length === 0) && (
          <div className="text-center py-8 text-muted-foreground">
            No active alerts at this time.
          </div>
        )}
      </CardContent>
    </Card>
  );
}