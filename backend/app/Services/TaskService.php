<?php

namespace App\Services;

use App\Models\Task;
use App\Models\User;
use App\Repositories\TaskRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class TaskService
{
    public function __construct(
        protected TaskRepository $taskRepository
    ) {}

    public function list(User $user, array $filters = []): LengthAwarePaginator
    {
        return $this->taskRepository->getAllForUser($user->id, $filters);
    }

    public function create(User $user, array $data): Task
    {
        $data['user_id'] = $user->id;
        return $this->taskRepository->create($data);
    }

    public function find(int $id, User $user): ?Task
    {
        return $this->taskRepository->findForUser($id, $user->id);
    }

    public function update(Task $task, array $data): Task
    {
        return $this->taskRepository->update($task, $data);
    }

    public function updateStatus(Task $task, string $status): Task
    {
        return $this->taskRepository->update($task, ['status' => $status]);
    }

    public function delete(Task $task): bool
    {
        return $this->taskRepository->delete($task);
    }

    public function getStats(User $user): array
    {
        return $this->taskRepository->getStats($user->id);
    }

    public function getUpcoming(User $user, int $days = 7): Collection
    {
        return $this->taskRepository->getUpcoming($user->id, $days);
    }
}
