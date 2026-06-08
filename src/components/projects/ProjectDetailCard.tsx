import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Project } from '@shared/types';
import { Calendar, User, Layout, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
interface ProjectDetailCardProps {
  project: Project;
}
export function ProjectDetailCard({ project }: ProjectDetailCardProps) {
  const isHealthy = project.progress >= 50 || project.status === 'Completed';
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card h-full flex flex-col group overflow-hidden border-white/10">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
              <Layout className="h-5 w-5" />
            </div>
            <Badge 
              variant={project.status === 'Overdue' ? 'destructive' : 'secondary'}
              className={cn(
                "capitalize font-bold",
                project.status === 'Completed' && "bg-success/20 text-success border-success/30",
                project.status === 'In Progress' && "bg-primary/20 text-primary border-primary/30 animate-pulse"
              )}
            >
              {project.status}
            </Badge>
          </div>
          <CardTitle className="mt-4 text-xl line-clamp-1">{project.name}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
            {project.description}
          </p>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
              <span className="text-muted-foreground">Progress</span>
              <span className={cn(isHealthy ? "text-success" : "text-warning")}>
                {project.progress}%
              </span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>Ends {new Date(project.endDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground justify-end">
              <User className="h-3.5 w-3.5" />
              <span className="truncate">Manager ID: {project.managerId.slice(-4)}</span>
            </div>
          </div>
          <button className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-primary hover:text-white transition-all text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300">
            View Details <ArrowRight className="h-4 w-4" />
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}