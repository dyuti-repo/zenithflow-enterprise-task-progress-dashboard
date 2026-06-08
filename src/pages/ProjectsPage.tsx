import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProjectDetailCard } from '@/components/projects/ProjectDetailCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { ApiResponse, Project } from '@shared/types';
import { Search, Filter, LayoutGrid } from 'lucide-react';
import { motion } from 'framer-motion';
export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const res = await fetch('/api/projects');
      const json = await res.json() as ApiResponse<Project[]>;
      return json.data || [];
    }
  });
  const filteredProjects = data?.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  ) ?? [];
  return (
    <AppLayout container>
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-extrabold tracking-tight flex items-center gap-3"
            >
              Project <span className="text-gradient">Insights</span>
            </motion.h1>
            <p className="text-muted-foreground">
              A high-level view of all active enterprise initiatives.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Find project..." 
                className="pl-10 w-full md:w-[250px] bg-secondary/50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="p-2 rounded-lg border bg-secondary/50 hover:bg-secondary transition-colors">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectDetailCard key={project.id} project={project} />
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="group cursor-pointer h-full min-h-[260px]"
            >
              <div className="h-full border-2 border-dashed border-muted rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4 hover:border-primary/50 hover:bg-primary/5 transition-all">
                <div className="p-4 rounded-full bg-muted group-hover:bg-primary group-hover:text-white transition-colors">
                  <LayoutGrid className="h-8 w-8" />
                </div>
                <div>
                  <p className="font-bold">Initialize New Project</p>
                  <p className="text-sm text-muted-foreground mt-1">Start a new venture and assign teams.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
        {!isLoading && filteredProjects.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed rounded-2xl text-muted-foreground">
            No projects found matching "{search}"
          </div>
        )}
      </div>
    </AppLayout>
  );
}