<?php

namespace App\Repositories;

use App\Models\Project;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class ProjectRepository
{
    public function __construct(
        protected Project $model
    ) {}

    public function getAllForUser(int $userId, array $filters = []): LengthAwarePaginator
    {
        $query = $this->model->where('user_id', $userId);

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (isset($filters['search'])) {
            $query->where('name', 'like', '%' . $filters['search'] . '%');
        }

        return $query->withCount(['tasks', 'tasks as completed_tasks_count' => function ($q) {
            $q->where('status', 'done');
        }])
        ->orderBy($filters['sort_by'] ?? 'created_at', $filters['sort_order'] ?? 'desc')
        ->paginate($filters['per_page'] ?? 15);
    }

    public function findForUser(int $id, int $userId): ?Project
    {
        return $this->model
            ->where('user_id', $userId)
            ->withCount(['tasks', 'tasks as completed_tasks_count' => function ($q) {
                $q->where('status', 'done');
            }])
            ->find($id);
    }

    public function create(array $data): Project
    {
        return $this->model->create($data);
    }

    public function update(Project $project, array $data): Project
    {
        $project->update($data);
        return $project->fresh();
    }

    public function delete(Project $project): bool
    {
        return $project->delete();
    }

    public function getStats(int $userId): array
    {
        $projects = $this->model->where('user_id', $userId);
        
        return [
            'total' => $projects->count(),
            'active' => (clone $projects)->active()->count(),
            'archived' => (clone $projects)->archived()->count(),
        ];
    }
}
