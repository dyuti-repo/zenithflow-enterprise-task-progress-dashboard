import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
interface KPICardProps {
  title: string;
  value: string | number;
  iconName: string;
  trend?: number;
  className?: string;
  index?: number;
}
export function KPICard({ title, value, iconName, trend, className, index = 0 }: KPICardProps) {
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.Activity;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className={cn("glass-card overflow-hidden group hover:ring-2 hover:ring-primary/20", className)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Icon className="h-5 w-5" />
            </div>
            {trend !== undefined && (
              <span className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full",
                trend > 0 ? "bg-success/10 text-success" : trend < 0 ? "bg-danger/10 text-danger" : "bg-muted text-muted-foreground"
              )}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            )}
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}