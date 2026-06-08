import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { TrendingUp, Award } from 'lucide-react';
import { Employee } from '@shared/types';
import { cn } from '@/lib/utils';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
interface EmployeeLeaderboardProps {
  employees: Employee[];
}
// Mock trend data for sparklines
const generateTrend = () => [...Array(7)].map(() => ({ val: Math.floor(Math.random() * 50) + 50 }));
export function EmployeeLeaderboard({ employees }: EmployeeLeaderboardProps) {
  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          Top Performers
        </CardTitle>
        <Badge variant="outline" className="bg-success/10 text-success border-success/20">Active Now</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {employees.map((emp, idx) => (
          <motion.div
            key={emp.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "flex items-center gap-4 p-3 rounded-xl transition-all border border-transparent",
              idx === 0 && "bg-amber-500/5 border-amber-500/20 shadow-glow shadow-amber-500/10",
              "hover:bg-accent/50 group"
            )}
          >
            <div className="relative">
              <Avatar className={cn("h-10 w-10", idx === 0 && "ring-2 ring-amber-500 ring-offset-2")}>
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${emp.name}`} />
                <AvatarFallback>{emp.name[0]}</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-success border-2 border-background" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{emp.name}</p>
              <p className="text-xs text-muted-foreground truncate">{emp.role}</p>
            </div>
            <div className="hidden sm:block w-16 h-8">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={generateTrend()}>
                  <Line 
                    type="monotone" 
                    dataKey="val" 
                    stroke={idx === 0 ? "hsl(var(--accent-amber))" : "hsl(var(--primary-indigo))"} 
                    strokeWidth={2} 
                    dot={false} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-sm font-bold">
                {emp.productivityScore}
                <TrendingUp className="h-3 w-3 text-success" />
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Score</p>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
}