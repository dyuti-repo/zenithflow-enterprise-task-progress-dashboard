import React from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Cell, 
  PieChart, 
  Pie, 
  LineChart, 
  Line, 
  CartesianGrid,
  Legend
} from 'recharts';
import { ChartCard } from '@/components/ui/chart-card';
const STATUS_DATA = [
  { name: 'Completed', value: 45, color: 'hsl(var(--success))' },
  { name: 'In Progress', value: 30, color: 'hsl(var(--primary-indigo))' },
  { name: 'Pending', value: 15, color: 'hsl(var(--accent-amber))' },
  { name: 'Overdue', value: 10, color: 'hsl(var(--danger))' },
];
const TREND_DATA = [
  { name: 'Mon', tasks: 12 },
  { name: 'Tue', tasks: 19 },
  { name: 'Wed', tasks: 15 },
  { name: 'Thu', tasks: 22 },
  { name: 'Fri', tasks: 30 },
  { name: 'Sat', tasks: 18 },
  { name: 'Sun', tasks: 14 },
];
const DEPT_DATA = [
  { name: 'Eng', done: 45, pending: 20 },
  { name: 'Product', done: 30, pending: 15 },
  { name: 'Design', done: 25, pending: 10 },
  { name: 'Marketing', done: 40, pending: 25 },
];
export function TaskStatusCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-12">
      <ChartCard title="Task Distribution" description="By completion status" delay={0.2}>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={STATUS_DATA}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {STATUS_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
               contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Weekly Completion Trend" description="Tasks finished over time" delay={0.3}>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={TREND_DATA}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
            <Tooltip />
            <Line type="monotone" dataKey="tasks" stroke="hsl(var(--primary-indigo))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Department Progress" description="Completed vs Pending" className="xl:col-span-1 lg:col-span-2" delay={0.4}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={DEPT_DATA} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="done" stackId="a" fill="hsl(var(--primary-indigo))" radius={[0, 4, 4, 0]} barSize={20} />
            <Bar dataKey="pending" stackId="a" fill="hsl(var(--accent-amber))" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}