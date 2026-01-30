export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'manager' | 'user';
    locale: string;
    email_verified_at: string | null;
    created_at: string;
}

export interface Project {
    id: number;
    name: string;
    description: string | null;
    color: string;
    status: 'active' | 'archived';
    tasks_count: number;
    completed_tasks_count: number;
    progress: number;
    created_at: string;
    updated_at: string;
}

export interface Task {
    id: number;
    title: string;
    description: string | null;
    status: 'todo' | 'in_progress' | 'review' | 'done';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    due_date: string | null;
    is_overdue: boolean;
    completed_at: string | null;
    project: {
        id: number;
        name: string;
        color: string;
    } | null;
    assignee: {
        id: number;
        name: string;
        email?: string;
    } | null;
    comments?: Comment[];
    comments_count?: number;
    created_at: string;
    updated_at: string;
}

export interface Comment {
    id: number;
    content: string;
    user: {
        id: number;
        name: string;
    };
    created_at: string;
}

export interface TaskStats {
    total: number;
    todo: number;
    in_progress: number;
    review: number;
    done: number;
    overdue: number;
    due_today: number;
}

export interface ProjectStats {
    total: number;
    active: number;
    archived: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    links: {
        first: string;
        last: string;
        prev: string | null;
        next: string | null;
    };
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
}

export interface AuthResponse {
    data: {
        user: User;
        token: string;
    };
    message: string;
}
