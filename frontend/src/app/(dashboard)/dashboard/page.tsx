'use client';

import { useTaskStats, useUpcomingTasks } from '@/hooks/use-tasks';
import { useProjectStats } from '@/hooks/use-projects';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge, getStatusBadgeVariant, getPriorityBadgeVariant } from '@/components/ui/badge';
import {
    CheckCircle,
    Clock,
    AlertTriangle,
    FolderKanban,
    TrendingUp,
    Calendar
} from 'lucide-react';
import { formatDate, capitalizeFirst } from '@/lib/utils';
import Link from 'next/link';

export default function DashboardPage() {
    const { data: taskStats, isLoading: loadingTaskStats } = useTaskStats();
    const { data: projectStats, isLoading: loadingProjectStats } = useProjectStats();
    const { data: upcomingTasks, isLoading: loadingUpcoming } = useUpcomingTasks(7);

    const stats = [
        {
            name: 'Total Tasks',
            value: taskStats?.total || 0,
            icon: CheckCircle,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-50 dark:bg-blue-900/20',
        },
        {
            name: 'In Progress',
            value: taskStats?.in_progress || 0,
            icon: TrendingUp,
            color: 'from-indigo-500 to-purple-500',
            bgColor: 'bg-indigo-50 dark:bg-indigo-900/20',
        },
        {
            name: 'Overdue',
            value: taskStats?.overdue || 0,
            icon: AlertTriangle,
            color: 'from-red-500 to-orange-500',
            bgColor: 'bg-red-50 dark:bg-red-900/20',
        },
        {
            name: 'Active Projects',
            value: projectStats?.active || 0,
            icon: FolderKanban,
            color: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-50 dark:bg-green-900/20',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Dashboard
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Overview of your tasks and projects
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.name} className="overflow-hidden">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {stat.name}
                                    </p>
                                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                                        {loadingTaskStats || loadingProjectStats ? '...' : stat.value}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                                    <stat.icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} style={{ color: 'rgb(99, 102, 241)' }} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Two column layout */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Task Status Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle>Task Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {loadingTaskStats ? (
                            <div className="animate-pulse space-y-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="h-10 bg-gray-200 dark:bg-gray-700 rounded" />
                                ))}
                            </div>
                        ) : (
                            ['todo', 'in_progress', 'review', 'done'].map((status) => {
                                const count = taskStats?.[status as keyof typeof taskStats] || 0;
                                const total = taskStats?.total || 1;
                                const percentage = Math.round((Number(count) / total) * 100) || 0;

                                return (
                                    <div key={status} className="flex items-center gap-4">
                                        <div className="w-24 text-sm text-gray-600 dark:text-gray-400">
                                            {capitalizeFirst(status)}
                                        </div>
                                        <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${status === 'done' ? 'bg-green-500' :
                                                        status === 'in_progress' ? 'bg-blue-500' :
                                                            status === 'review' ? 'bg-yellow-500' :
                                                                'bg-gray-400'
                                                    }`}
                                                style={{ width: `${percentage}%` }}
                                            />
                                        </div>
                                        <div className="w-12 text-sm font-medium text-gray-900 dark:text-white text-right">
                                            {count}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </CardContent>
                </Card>

                {/* Upcoming Tasks */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Upcoming Tasks</CardTitle>
                        <Link
                            href="/tasks"
                            className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {loadingUpcoming ? (
                            <div className="animate-pulse space-y-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded" />
                                ))}
                            </div>
                        ) : upcomingTasks && upcomingTasks.length > 0 ? (
                            <div className="space-y-3">
                                {upcomingTasks.slice(0, 5).map((task) => (
                                    <Link
                                        key={task.id}
                                        href={`/tasks?id=${task.id}`}
                                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: task.project?.color || '#6366f1' }}
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-gray-900 dark:text-white truncate">
                                                {task.title}
                                            </p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                                {task.project?.name}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={getPriorityBadgeVariant(task.priority)}>
                                                {capitalizeFirst(task.priority)}
                                            </Badge>
                                            {task.due_date && (
                                                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                                                    <Calendar className="w-4 h-4" />
                                                    {formatDate(task.due_date)}
                                                </div>
                                            )}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                                <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>No upcoming tasks</p>
                                <Link
                                    href="/tasks"
                                    className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mt-2 inline-block"
                                >
                                    Create your first task
                                </Link>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
