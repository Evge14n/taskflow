<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Resources\CommentResource;
use App\Models\Task;
use App\Repositories\CommentRepository;
use App\Services\TaskService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function __construct(
        protected CommentRepository $commentRepository,
        protected TaskService $taskService
    ) {}

    /**
     * Get all comments for a task
     */
    public function index(Request $request, int $taskId): JsonResponse
    {
        $task = $this->taskService->find($taskId, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        $comments = $this->commentRepository->getAllForTask($taskId);

        return response()->json([
            'data' => CommentResource::collection($comments),
        ]);
    }

    /**
     * Add a comment to a task
     */
    public function store(StoreCommentRequest $request, int $taskId): JsonResponse
    {
        $task = $this->taskService->find($taskId, $request->user());

        if (!$task) {
            return response()->json([
                'message' => 'Task not found',
            ], 404);
        }

        $comment = $this->commentRepository->create([
            'task_id' => $taskId,
            'user_id' => $request->user()->id,
            'content' => $request->validated('content'),
        ]);

        return response()->json([
            'message' => 'Comment added successfully',
            'data' => new CommentResource($comment->load('user:id,name')),
        ], 201);
    }

    /**
     * Delete a comment
     */
    public function destroy(Request $request, int $taskId, int $commentId): JsonResponse
    {
        $comment = $this->commentRepository->findForUser($commentId, $request->user()->id);

        if (!$comment || $comment->task_id !== $taskId) {
            return response()->json([
                'message' => 'Comment not found',
            ], 404);
        }

        $this->commentRepository->delete($comment);

        return response()->json([
            'message' => 'Comment deleted successfully',
        ]);
    }
}
