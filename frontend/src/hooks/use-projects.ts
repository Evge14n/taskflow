'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { Project, ProjectStats, PaginatedResponse } from '@/types';

interface ProjectFilters {
    status?: string;
    search?: string;
    page?: number;
    per_page?: number;
}

interface CreateProjectData {
    name: string;
    description?: string;
    color?: string;
}

interface UpdateProjectData extends Partial<CreateProjectData> {
    status?: 'active' | 'archived';
}

export function useProjects(filters: ProjectFilters = {}) {
    return useQuery({
        queryKey: ['projects', filters],
        queryFn: async () => {
            const params = new URLSearchParams();
            Object.entries(filters).forEach(([key, value]) => {
                if (value !== undefined) params.append(key, String(value));
            });
            const { data } = await api.get<PaginatedResponse<Project>>(`/v1/projects?${params}`);
            return data;
        },
    });
}

export function useProject(id: number) {
    return useQuery({
        queryKey: ['project', id],
        queryFn: async () => {
            const { data } = await api.get<{ data: Project }>(`/v1/projects/${id}`);
            return data.data;
        },
        enabled: !!id,
    });
}

export function useProjectStats() {
    return useQuery({
        queryKey: ['project-stats'],
        queryFn: async () => {
            const { data } = await api.get<{ data: ProjectStats }>('/v1/projects/stats');
            return data.data;
        },
    });
}

export function useCreateProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (projectData: CreateProjectData) => {
            const { data } = await api.post<{ data: Project }>('/v1/projects', projectData);
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            queryClient.invalidateQueries({ queryKey: ['project-stats'] });
        },
    });
}

export function useUpdateProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, ...projectData }: UpdateProjectData & { id: number }) => {
            const { data } = await api.put<{ data: Project }>(`/v1/projects/${id}`, projectData);
            return data.data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            queryClient.invalidateQueries({ queryKey: ['project', data.id] });
            queryClient.invalidateQueries({ queryKey: ['project-stats'] });
        },
    });
}

export function useDeleteProject() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/v1/projects/${id}`);
            return id;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects'] });
            queryClient.invalidateQueries({ queryKey: ['project-stats'] });
        },
    });
}
