<?php

namespace App\Repositories;

use App\Models\Task;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class TaskRepository
{
    public function __construct(
        protected Task $model
    ) {}

    public function getAllForUser(int $userId, array $filters = []): LengthAwarePaginator
    {
        $query = $this->model->where('user_id', $userId)
            ->with(['project:id,name,color', 'assignee:id,name']);

        // Filters
        if (isset($filters['project_id'])) {
            $query->where('project_id', $filters['project_id']);
        }

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (isset($filters['priority'])) {
            $query->where('priority', $filters['priority']);
        }

        if (isset($filters['overdue']) && $filters['overdue']) {
            $query->overdue();
        }

        if (isset($filters['due_today']) && $filters['due_today']) {
            $query->dueToday();
        }

        if (isset($filters['search'])) {
            $query->where('title', 'like', '%' . $filters['search'] . '%');
        }

        return $query
            ->orderBy($filters['sort_by'] ?? 'created_at', $filters['sort_order'] ?? 'desc')
            ->paginate($filters['per_page'] ?? 15);
    }

    public function findForUser(int $id, int $userId): ?Task
    {
        return $this->model
            ->where('user_id', $userId)
            ->with(['project:id,name,color', 'assignee:id,name,email', 'comments.user:id,name'])
            ->find($id);
    }

    public function create(array $data): Task
    {
        return $this->model->create($data);
    }

    public function update(Task $task, array $data): Task
    {
        // Auto-set completed_at when status changes to done
        if (isset($data['status']) && $data['status'] === 'done' && $task->status !== 'done') {
            $data['completed_at'] = now();
        }
        
        // Clear completed_at if status changes from done
        if (isset($data['status']) && $data['status'] !== 'done' && $task->status === 'done') {
            $data['completed_at'] = null;
        }

        $task->update($data);
        return $task->fresh(['project:id,name,color', 'assignee:id,name']);
    }

    public function delete(Task $task): bool
    {
        return $task->delete();
    }

    public function getStats(int $userId): array
    {
        $tasks = $this->model->where('user_id', $userId);
        
        return [
            'total' => $tasks->count(),
            'todo' => (clone $tasks)->status('todo')->count(),
            'in_progress' => (clone $tasks)->status('in_progress')->count(),
            'review' => (clone $tasks)->status('review')->count(),
            'done' => (clone $tasks)->status('done')->count(),
            'overdue' => (clone $tasks)->overdue()->count(),
            'due_today' => (clone $tasks)->dueToday()->count(),
        ];
    }

    public function getUpcoming(int $userId, int $days = 7): \Illuminate\Database\Eloquent\Collection
    {
        return $this->model
            ->where('user_id', $userId)
            ->upcoming($days)
            ->with('project:id,name,color')
            ->orderBy('due_date')
            ->limit(10)
            ->get();
    }
}
