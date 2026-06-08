import React from 'react';
import { ChartCard } from '@/components/ui/chart-card';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
interface DepartmentStatsProps {
  teamStats: any[];
}
const COMPARISON_DATA = [
  { subject: 'Speed', Eng: 85, Prod: 70, Design: 90, Mark: 65, fullMark: 100 },
  { subject: 'Quality', Eng: 95, Prod: 85, Design: 80, Mark: 75, fullMark: 100 },
  { subject: 'Efficiency', Eng: 80, Prod: 95, Design: 70, Mark: 80, fullMark: 100 },
  { subject: 'Volume', Eng: 70, Prod: 80, Design: 75, Mark: 95, fullMark: 100 },
  { subject: 'Innovation', Eng: 90, Prod: 75, Design: 95, Mark: 70, fullMark: 100 },
];
export function DepartmentStats({ teamStats }: DepartmentStatsProps) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      <ChartCard title="Capability Radar" description="Cross-functional metric comparison">
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={COMPARISON_DATA}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} hide />
            <Radar
              name="Engineering"
              dataKey="Eng"
              stroke="hsl(var(--primary-indigo))"
              fill="hsl(var(--primary-indigo))"
              fillOpacity={0.4}
            />
            <Radar
              name="Product"
              dataKey="Prod"
              stroke="hsl(var(--accent-amber))"
              fill="hsl(var(--accent-amber))"
              fillOpacity={0.4}
            />
            <Tooltip />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
          </RadarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Team Productivity" description="Avg. score by department">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={teamStats}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <YAxis hide domain={[0, 100]} />
            <Tooltip 
              cursor={{ fill: 'hsl(var(--primary-indigo) / 0.05)' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }} 
            />
            <Bar 
              dataKey="avgProductivity" 
              name="Productivity Score" 
              fill="hsl(var(--primary-indigo))" 
              radius={[6, 6, 0, 0]} 
              barSize={40}
            />
            <Bar 
              dataKey="completionRate" 
              name="Completion Rate %" 
              fill="hsl(var(--success))" 
              radius={[6, 6, 0, 0]} 
              barSize={40}
            />
            <Legend wrapperStyle={{ fontSize: '10px' }} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}