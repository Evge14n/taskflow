'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Task, TaskStats, PaginatedResponse } from '@/types';

interface TaskFilters {
    project_id?: number;
    status?: string;
    priority?: string;
    overdue?: boolean;
    due_today?: boolean;
    search?: string;
    page?: number;
    per_page?: number;
}

interface CreateTaskData {
    project_id: number;
    title: string;
    description?: string;
    priority?: string;
    due_date?: string;
    assigned_to?: number;
}

interface UpdateTaskData extends Partial<CreateTaskData> {
    status?: string;
}

export function useTasks(filters: TaskFilters = {}) {
    return useQuery({
        queryKey: ['tasks', filters],
        queryFn: async () => {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined) params.append(key, String(value));
            });
            const { data } = await api.get<PaginatedResponse<Task>>(`/v1/tasks?${params}`);
            return data;
        },
    });
}

export function useTask(id: number) {
    return useQuery({
        queryKey: ['task', id],
        queryFn: async () => {
            const { data } = await api.get<{ data: Task }>(`/v1/tasks/${id}`);
            return data.data;
        },
        enabled: !!id,
    });
}

export function useTaskStats() {
    return useQuery({
        queryKey: ['task-stats'],
        queryFn: async () => {
            const { data } = await api.get<{ data: TaskStats }>('/v1/tasks/stats');
            return data.data;
        },
    });
}

export function useUpcomingTasks(days: number = 7) {
    return useQuery({
        queryKey: ['upcoming-tasks', days],
        queryFn: async () => {
            const { data } = await api.get<{ data: Task[] }>(`/v1/tasks/upcoming?days=${days}`);
            return data.data;
        },
    });
}

export function useCreateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (taskData: CreateTaskData) => {
            const { data } = await api.post<{ data: Task }>('/v1/tasks', taskData);
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.invalidateQueries({ queryKey: ['task-stats'] });
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });
}

export function useUpdateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, ...taskData }: UpdateTaskData & { id: number }) => {
            const { data } = await api.put<{ data: Task }>(`/v1/tasks/${id}`, taskData);
            return data.data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.invalidateQueries({ queryKey: ['task', data.id] });
            queryClient.invalidateQueries({ queryKey: ['task-stats'] });
        },
    });
}

export function useUpdateTaskStatus() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, status }: { id: number; status: string }) => {
            const { data } = await api.patch<{ data: Task }>(`/v1/tasks/${id}/status`, { status });
            return data.data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.invalidateQueries({ queryKey: ['task', data.id] });
            queryClient.invalidateQueries({ queryKey: ['task-stats'] });
        },
    });
}

export function useDeleteTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/v1/tasks/${id}`);
            return id;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            queryClient.invalidateQueries({ queryKey: ['task-stats'] });
            queryClient.invalidateQueries({ queryKey: ['projects'] });
        },
    });
}
