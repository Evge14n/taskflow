<?php

namespace App\Repositories;

use App\Models\Comment;
use Illuminate\Database\Eloquent\Collection;

class CommentRepository
{
    public function __construct(
        protected Comment $model
    ) {}

    public function getAllForTask(int $taskId): Collection
    {
        return $this->model
            ->where('task_id', $taskId)
            ->with('user:id,name')
            ->orderBy('created_at', 'desc')
            ->get();
    }

    public function create(array $data): Comment
    {
        return $this->model->create($data);
    }

    public function findForUser(int $id, int $userId): ?Comment
    {
        return $this->model
            ->where('id', $id)
            ->where('user_id', $userId)
            ->first();
    }

    public function delete(Comment $comment): bool
    {
        return $comment->delete();
    }
}
