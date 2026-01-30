import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

export function formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        todo: 'bg-gray-500',
        in_progress: 'bg-blue-500',
        review: 'bg-yellow-500',
        done: 'bg-green-500',
    };
    return colors[status] || 'bg-gray-500';
}

export function getPriorityColor(priority: string): string {
    const colors: Record<string, string> = {
        low: 'text-gray-500 bg-gray-100 dark:bg-gray-800',
        medium: 'text-blue-500 bg-blue-100 dark:bg-blue-900',
        high: 'text-orange-500 bg-orange-100 dark:bg-orange-900',
        urgent: 'text-red-500 bg-red-100 dark:bg-red-900',
    };
    return colors[priority] || 'text-gray-500 bg-gray-100';
}

export function capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).replace('_', ' ');
}
