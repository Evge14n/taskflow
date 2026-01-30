'use client';

import { useState } from 'react';
import { useTasks, useCreateTask, useUpdateTaskStatus, useDeleteTask } from '@/hooks/use-tasks';
import { useProjects } from '@/hooks/use-projects';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge, getStatusBadgeVariant, getPriorityBadgeVariant } from '@/components/ui/badge';
import { Plus, CheckSquare, Calendar, Filter, ChevronDown } from 'lucide-react';
import { formatDate, capitalizeFirst, cn } from '@/lib/utils';

const statusOptions = ['todo', 'in_progress', 'review', 'done'];
const priorityOptions = ['low', 'medium', 'high', 'urgent'];

export default function TasksPage() {
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [priorityFilter, setPriorityFilter] = useState<string>('');
    const [showCreateForm, setShowCreateForm] = useState(false);

    // Form state
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskProjectId, setNewTaskProjectId] = useState<number | null>(null);
    const [newTaskPriority, setNewTaskPriority] = useState('medium');
    const [newTaskDueDate, setNewTaskDueDate] = useState('');

    const { data: tasksData, isLoading } = useTasks({
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
    });
    const { data: projectsData } = useProjects();
    const createTask = useCreateTask();
    const updateStatus = useUpdateTaskStatus();
    const deleteTask = useDeleteTask();

    const tasks = tasksData?.data || [];
    const projects = projectsData?.data || [];

    const handleCreateTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim() || !newTaskProjectId) return;

        createTask.mutate(
            {
                project_id: newTaskProjectId,
                title: newTaskTitle,
                priority: newTaskPriority,
                due_date: newTaskDueDate || undefined,
            },
            {
                onSuccess: () => {
                    setNewTaskTitle('');
                    setNewTaskDueDate('');
                    setShowCreateForm(false);
                },
            }
        );
    };

    const handleStatusChange = (taskId: number, newStatus: string) => {
        updateStatus.mutate({ id: taskId, status: newStatus });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Tasks
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage and track your tasks
                    </p>
                </div>
                <Button onClick={() => setShowCreateForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Task
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                    <option value="">All Status</option>
                    {statusOptions.map((status) => (
                        <option key={status} value={status}>
                            {capitalizeFirst(status)}
                        </option>
                    ))}
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                    <option value="">All Priority</option>
                    {priorityOptions.map((priority) => (
                        <option key={priority} value={priority}>
                            {capitalizeFirst(priority)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Create Task Form */}
            {showCreateForm && (
                <Card>
                    <CardContent className="p-6">
                        <form onSubmit={handleCreateTask} className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Create New Task
                            </h3>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <Input
                                    placeholder="Task title"
                                    value={newTaskTitle}
                                    onChange={(e) => setNewTaskTitle(e.target.value)}
                                    autoFocus
                                />

                                <select
                                    value={newTaskProjectId || ''}
                                    onChange={(e) => setNewTaskProjectId(Number(e.target.value))}
                                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    required
                                >
                                    <option value="">Select project</option>
                                    {projects.map((project) => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <select
                                    value={newTaskPriority}
                                    onChange={(e) => setNewTaskPriority(e.target.value)}
                                    className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                >
                                    {priorityOptions.map((priority) => (
                                        <option key={priority} value={priority}>
                                            {capitalizeFirst(priority)} Priority
                                        </option>
                                    ))}
                                </select>

                                <Input
                                    type="date"
                                    value={newTaskDueDate}
                                    onChange={(e) => setNewTaskDueDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" isLoading={createTask.isPending}>
                                    Create Task
                                </Button>
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setShowCreateForm(false)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Tasks List */}
            {isLoading ? (
                <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
                    ))}
                </div>
            ) : tasks.length > 0 ? (
                <div className="space-y-3">
                    {tasks.map((task) => (
                        <Card key={task.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                                <div className="flex items-center gap-4">
                                    {/* Status checkbox */}
                                    <button
                                        onClick={() => handleStatusChange(
                                            task.id,
                                            task.status === 'done' ? 'todo' : 'done'
                                        )}
                                        className={cn(
                                            'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
                                            task.status === 'done'
                                                ? 'bg-green-500 border-green-500 text-white'
                                                : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
                                        )}
                                    >
                                        {task.status === 'done' && (
                                            <CheckSquare className="w-4 h-4" />
                                        )}
                                    </button>

                                    {/* Project color indicator */}
                                    <div
                                        className="w-2 h-10 rounded-full"
                                        style={{ backgroundColor: task.project?.color || '#6366f1' }}
                                    />

                                    {/* Task info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h3 className={cn(
                                                'font-medium text-gray-900 dark:text-white',
                                                task.status === 'done' && 'line-through text-gray-500'
                                            )}>
                                                {task.title}
                                            </h3>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            <span>{task.project?.name}</span>
                                            {task.due_date && (
                                                <>
                                                    <span>•</span>
                                                    <span className={cn(
                                                        'flex items-center gap-1',
                                                        task.is_overdue && 'text-red-500'
                                                    )}>
                                                        <Calendar className="w-3 h-3" />
                                                        {formatDate(task.due_date)}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Badges */}
                                    <div className="flex items-center gap-2">
                                        <Badge variant={getStatusBadgeVariant(task.status)}>
                                            {capitalizeFirst(task.status)}
                                        </Badge>
                                        <Badge variant={getPriorityBadgeVariant(task.priority)}>
                                            {capitalizeFirst(task.priority)}
                                        </Badge>
                                    </div>

                                    {/* Status dropdown */}
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                        className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                    >
                                        {statusOptions.map((status) => (
                                            <option key={status} value={status}>
                                                {capitalizeFirst(status)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card>
                    <CardContent className="py-16 text-center">
                        <CheckSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            No tasks found
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">
                            {statusFilter || priorityFilter
                                ? 'Try adjusting your filters'
                                : 'Create your first task to get started'}
                        </p>
                        {!statusFilter && !priorityFilter && (
                            <Button onClick={() => setShowCreateForm(true)}>
                                <Plus className="w-4 h-4 mr-2" />
                                Create Task
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
