'use client';

import { useParams, useRouter } from 'next/navigation';
import { useProject } from '@/hooks/use-projects';
import { useTasks, useUpdateTaskStatus } from '@/hooks/use-tasks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge, getStatusBadgeVariant, getPriorityBadgeVariant } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle, Clock, AlertTriangle, CalendarDays } from 'lucide-react';
import { formatDate, capitalizeFirst } from '@/lib/utils';
import Link from 'next/link';

const statusOptions = ['todo', 'in_progress', 'review', 'done'];

export default function ProjectDetailPage() {
    const params = useParams();
    const router = useRouter();
    const projectId = Number(params.id);

    const { data: project, isLoading: loadingProject } = useProject(projectId);
    const { data: tasksData, isLoading: loadingTasks } = useTasks({ project_id: projectId });
    const updateStatus = useUpdateTaskStatus();

    const tasks = tasksData?.data || [];

    if (loadingProject) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="text-center py-20">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Project Not Found</h1>
                <Button onClick={() => router.push('/projects')}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Projects
                </Button>
            </div>
        );
    }

    const todoTasks = tasks.filter(t => t.status === 'todo');
    const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
    const reviewTasks = tasks.filter(t => t.status === 'review');
    const doneTasks = tasks.filter(t => t.status === 'done');

    const handleStatusChange = (taskId: number, newStatus: string) => {
        updateStatus.mutate({ id: taskId, status: newStatus });
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={() => router.push('/projects')}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                </Button>
                <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: project.color || '#6366f1' }}
                />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {project.name}
                </h1>
                <Badge variant="default">
                    {project.tasks_count} tasks
                </Badge>
            </div>

            {project.description && (
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
                    {project.description}
                </p>
            )}

            {/* Stats */}
            <div className="grid sm:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                            <Clock className="w-5 h-5 text-gray-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{todoTasks.length}</p>
                            <p className="text-sm text-gray-500">To Do</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{inProgressTasks.length}</p>
                            <p className="text-sm text-gray-500">In Progress</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                            <CalendarDays className="w-5 h-5 text-yellow-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{reviewTasks.length}</p>
                            <p className="text-sm text-gray-500">In Review</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{doneTasks.length}</p>
                            <p className="text-sm text-gray-500">Completed</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Kanban Board */}
            <div className="grid lg:grid-cols-4 gap-4">
                {[
                    { status: 'todo', title: 'To Do', tasks: todoTasks, color: 'bg-gray-500' },
                    { status: 'in_progress', title: 'In Progress', tasks: inProgressTasks, color: 'bg-blue-500' },
                    { status: 'review', title: 'Review', tasks: reviewTasks, color: 'bg-yellow-500' },
                    { status: 'done', title: 'Done', tasks: doneTasks, color: 'bg-green-500' },
                ].map((column) => (
                    <div key={column.status} className="space-y-3">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${column.color}`} />
                            <h3 className="font-semibold text-gray-900 dark:text-white">{column.title}</h3>
                            <span className="text-sm text-gray-500">({column.tasks.length})</span>
                        </div>

                        <div className="space-y-2 min-h-[200px] bg-gray-50 dark:bg-slate-800/50 rounded-lg p-2">
                            {loadingTasks ? (
                                <div className="animate-pulse space-y-2">
                                    {[1, 2].map((i) => (
                                        <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                                    ))}
                                </div>
                            ) : column.tasks.length === 0 ? (
                                <p className="text-center text-gray-400 py-8 text-sm">No tasks</p>
                            ) : (
                                column.tasks.map((task) => (
                                    <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow">
                                        <CardContent className="p-3">
                                            <p className="font-medium text-gray-900 dark:text-white text-sm mb-2">
                                                {task.title}
                                            </p>
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <Badge variant={getPriorityBadgeVariant(task.priority)} className="text-xs">
                                                    {capitalizeFirst(task.priority)}
                                                </Badge>
                                                {task.due_date && (
                                                    <span className="text-xs text-gray-500 flex items-center gap-1">
                                                        <CalendarDays className="w-3 h-3" />
                                                        {formatDate(task.due_date)}
                                                    </span>
                                                )}
                                            </div>
                                            {/* Quick status change */}
                                            <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                                                <select
                                                    className="w-full text-xs bg-gray-100 dark:bg-gray-700 border-0 rounded px-2 py-1"
                                                    value={task.status}
                                                    onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                                >
                                                    {statusOptions.map((s) => (
                                                        <option key={s} value={s}>{capitalizeFirst(s)}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Task Button */}
            <div className="flex justify-center">
                <Link href={`/tasks?project=${projectId}`}>
                    <Button>
                        Add Task to This Project
                    </Button>
                </Link>
            </div>
        </div>
    );
}
