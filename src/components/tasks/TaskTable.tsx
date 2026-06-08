import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from '@tanstack/react-table';
import { Task, TaskStatus, Priority } from '@shared/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, CheckCircle2, Clock, PlayCircle, Search, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
const columnHelper = createColumnHelper<Task>();
const StatusBadge = ({ status }: { status: TaskStatus }) => {
  const configs: Record<TaskStatus, { color: string; icon: any }> = {
    'Completed': { color: 'bg-success/15 text-success border-success/20', icon: CheckCircle2 },
    'In Progress': { color: 'bg-primary/15 text-primary border-primary/20', icon: PlayCircle },
    'Pending': { color: 'bg-warning/15 text-warning border-warning/20', icon: Clock },
    'Overdue': { color: 'bg-danger/15 text-danger border-danger/20', icon: AlertCircle },
  };
  const config = configs[status] || configs['Pending'];
  const Icon = config.icon;
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-medium px-2 py-0.5", config.color)}>
      <Icon className="h-3.5 w-3.5" />
      {status}
    </Badge>
  );
};
const PriorityBadge = ({ priority }: { priority: Priority }) => {
  const colors: Record<Priority, string> = {
    'Low': 'text-muted-foreground',
    'Medium': 'text-blue-500',
    'High': 'text-orange-500',
    'Critical': 'text-danger font-bold uppercase tracking-tighter',
  };
  return <span className={cn("text-xs font-semibold", colors[priority])}>{priority}</span>;
};
interface TaskTableProps {
  tasks: Task[];
  onStatusChange?: (taskId: string, status: TaskStatus) => void;
}
export function TaskTable({ tasks }: TaskTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const columns = useMemo(() => [
    columnHelper.accessor('title', {
      header: ({ column }) => (
        <div className="flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors" onClick={() => column.toggleSorting()}>
          Title <ArrowUpDown className="h-3 w-3" />
        </div>
      ),
      cell: info => (
        <div className="max-w-[240px]">
          <p className="font-bold text-foreground truncate">{info.getValue()}</p>
          <p className="text-xs text-muted-foreground truncate">{info.row.original.description}</p>
        </div>
      ),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: info => <StatusBadge status={info.getValue()} />,
    }),
    columnHelper.accessor('priority', {
      header: 'Priority',
      cell: info => <PriorityBadge priority={info.getValue()} />,
    }),
    columnHelper.accessor('progress', {
      header: 'Progress',
      cell: info => (
        <div className="w-32 space-y-1.5">
          <div className="flex justify-between text-[10px] font-medium">
            <span>{info.getValue()}%</span>
          </div>
          <Progress value={info.getValue()} className="h-1.5" />
        </div>
      ),
    }),
    columnHelper.accessor('dueDate', {
      header: 'Due Date',
      cell: info => <span className="text-sm font-mono">{info.getValue()}</span>,
    }),
  ], []);
  const table = useReactTable({
    data: tasks,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={globalFilter}
            onChange={e => setGlobalFilter(e.target.value)}
            className="pl-10 bg-secondary/50"
          />
        </div>
      </div>
      <div className="rounded-xl border glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              {table.getHeaderGroups().map(headerGroup => (
                <TableRow key={headerGroup.id} className="hover:bg-transparent">
                  {headerGroup.headers.map(header => (
                    <TableHead key={header.id} className="text-xs font-bold uppercase tracking-wider py-4">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map(row => (
                  <TableRow 
                    key={row.id} 
                    className="group transition-colors hover:bg-primary/5 active:scale-[0.995]"
                  >
                    {row.getVisibleCells().map(cell => (
                      <TableCell key={cell.id} className="py-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-32 text-center text-muted-foreground">
                    No tasks found matching your criteria.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}