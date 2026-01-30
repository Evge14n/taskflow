<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Requests\UpdateTaskStatusRequest;
use App\Http\Resources\TaskResource;
use App\Services\TaskService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TaskController extends Controller
{
    public function __construct(
        protected TaskService $taskService
    ) {}

    /**
     * Get all tasks for authenticated user
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $filters = $request->only([
            'project_id', 'status', 'priority', 'overdue', 'due_today',
            'search', 'sort_by', 'sort_order', 'per_page'
        ]);
        
        $tasks = $this->taskService->list($request->user(), $filters);

        return TaskResource::collection($tasks);
    }

    /**
     * Create a new task
     */
    public function store(StoreTaskRequest $request): JsonResponse
    {
        $task = $this->taskService->create($request->user(), $request->validated());

        return response()->json([
            'message' => 'Task created successfully',
            'data' => new TaskResource($task->load(['project:id,name,color', 'assignee:id,name'])),
        ], 201);
    }

    /**
     * Get a specific task
     */
    public function show(Request $request, int $id): JsonResponse
    {
        $task = $this->taskService->find($id, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        return response()->json([
            'data' => new TaskResource($task),
        ]);
    }

    /**
     * Update a task
     */
    public function update(UpdateTaskRequest $request, int $id): JsonResponse
    {
        $task = $this->taskService->find($id, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        $updated = $this->taskService->update($task, $request->validated());

        return response()->json([
            'message' => 'Task updated successfully',
            'data' => new TaskResource($updated),
        ]);
    }

    /**
     * Update task status only
     */
    public function updateStatus(UpdateTaskStatusRequest $request, int $id): JsonResponse
    {
        $task = $this->taskService->find($id, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        $updated = $this->taskService->updateStatus($task, $request->validated('status'));

        return response()->json([
            'message' => 'Task status updated successfully',
            'data' => new TaskResource($updated),
        ]);
    }

    /**
     * Delete a task
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $task = $this->taskService->find($id, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        $this->taskService->delete($task);

        return response()->json([
            'message' => 'Task deleted successfully',
        ]);
    }

    /**
     * Get task statistics
     */
    public function stats(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $this->taskService->getStats($request->user()),
        ]);
    }

    /**
     * Get upcoming tasks
     */
    public function upcoming(Request $request): JsonResponse
    {
        $days = $request->get('days', 7);
        $tasks = $this->taskService->getUpcoming($request->user(), $days);

        return response()->json([
            'data' => TaskResource::collection($tasks),
        ]);
    }
}
