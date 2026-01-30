<?php

namespace App\Services;

use App\Models\Project;
use App\Models\User;
use App\Repositories\ProjectRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ProjectService
{
    public function __construct(
        protected ProjectRepository $projectRepository
    ) {}

    public function list(User $user, array $filters = []): LengthAwarePaginator
    {
        return $this->projectRepository->getAllForUser($user->id, $filters);
    }

    public function create(User $user, array $data): Project
    {
        $data['user_id'] = $user->id;
        return $this->projectRepository->create($data);
    }

    public function find(int $id, User $user): ?Project
    {
        return $this->projectRepository->findForUser($id, $user->id);
    }

    public function update(Project $project, array $data): Project
    {
        return $this->projectRepository->update($project, $data);
    }

    public function delete(Project $project): bool
    {
        return $this->projectRepository->delete($project);
    }

    public function getStats(User $user): array
    {
        return $this->projectRepository->getStats($user->id);
    }
}
