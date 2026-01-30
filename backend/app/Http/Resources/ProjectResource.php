<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'description' => $this->description,
            'color' => $this->color,
            'status' => $this->status,
            'tasks_count' => $this->whenCounted('tasks'),
            'completed_tasks_count' => $this->completed_tasks_count ?? 0,
            'progress' => $this->when(
                isset($this->tasks_count) && $this->tasks_count > 0,
                fn () => round(($this->completed_tasks_count / $this->tasks_count) * 100, 1),
                0
            ),
            'created_at' => $this->created_at->toISOString(),
            'updated_at' => $this->updated_at->toISOString(),
        ];
    }
}
