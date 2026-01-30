'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { useAuthStore, useHasHydrated } from '@/lib/auth-store';
import { AuthResponse, User } from '@/types';

interface LoginData {
    email: string;
    password: string;
}

interface RegisterData extends LoginData {
    name: string;
    password_confirmation: string;
}

export function useAuth() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user, token, setAuth, clearAuth } = useAuthStore();
    const hasHydrated = useHasHydrated();

    // Only fetch current user if we have a token AND are hydrated
    const shouldFetchUser = hasHydrated && !!token;

    // Get current user - only when authenticated
    const { data: currentUser, isLoading: isLoadingUser } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data } = await api.get<{ data: User }>('/v1/auth/me');
            return data.data;
        },
        enabled: shouldFetchUser,
        retry: false,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });

    // Login mutation
    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginData) => {
            const { data } = await api.post<AuthResponse>('/v1/auth/login', credentials);
            return data;
        },
        onSuccess: (data) => {
            setAuth(data.data.user, data.data.token);
            queryClient.invalidateQueries({ queryKey: ['user'] });
            router.push('/dashboard');
        },
    });

    // Register mutation
    const registerMutation = useMutation({
        mutationFn: async (userData: RegisterData) => {
            const { data } = await api.post<AuthResponse>('/v1/auth/register', userData);
            return data;
        },
        onSuccess: (data) => {
            setAuth(data.data.user, data.data.token);
            queryClient.invalidateQueries({ queryKey: ['user'] });
            router.push('/dashboard');
        },
    });

    // Logout mutation
    const logoutMutation = useMutation({
        mutationFn: async () => {
            await api.post('/v1/auth/logout');
        },
        onSuccess: () => {
            clearAuth();
            queryClient.clear();
            router.push('/login');
        },
        onError: () => {
            // Even if logout fails, clear local state
            clearAuth();
            queryClient.clear();
            router.push('/login');
        },
    });

    // isLoading is true only while hydrating OR while fetching user with a token
    const isLoading = !hasHydrated || (shouldFetchUser && isLoadingUser);

    return {
        user: currentUser || user,
        isLoading,
        isAuthenticated: !!token,
        login: loginMutation.mutate,
        register: registerMutation.mutate,
        logout: logoutMutation.mutate,
        isLoggingIn: loginMutation.isPending,
        isRegistering: registerMutation.isPending,
        loginError: loginMutation.error,
        registerError: registerMutation.error,
    };
}
