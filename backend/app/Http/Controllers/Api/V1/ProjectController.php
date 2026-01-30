<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Http\Resources\ProjectResource;
use App\Services\ProjectService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProjectController extends Controller
{
    public function __construct(
        protected ProjectService $projectService
    ) {}

    /**
     * Get all projects for authenticated user
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $filters = $request->only(['status', 'search', 'sort_by', 'sort_order', 'per_page']);
        $projects = $this->projectService->list($request->user(), $filters);

        return ProjectResource::collection($projects);
    }

    /**
     * Create a new project
     */
    public function store(StoreProjectRequest $request): JsonResponse
    {
        $project = $this->projectService->create($request->user(), $request->validated());

        return response()->json([
            'message' => 'Project created successfully',
            'data' => new ProjectResource($project),
        ], 201);
    }

    /**
     * Get a specific project
     */
    public function show(Request $request, int $id): JsonResponse
    {
        $project = $this->projectService->find($id, $request->user());

        if (!$project) {
            return response()->json([
                'message' => 'Project not found',
            ], 404);
        }

        return response()->json([
            'data' => new ProjectResource($project),
        ]);
    }

    /**
     * Update a project
     */
    public function update(UpdateProjectRequest $request, int $id): JsonResponse
    {
        $project = $this->projectService->find($id, $request->user());

        if (!$project) {
            return response()->json([
                'message' => 'Project not found',
            ], 404);
        }

        $updated = $this->projectService->update($project, $request->validated());

        return response()->json([
            'message' => 'Project updated successfully',
            'data' => new ProjectResource($updated),
        ]);
    }

    /**
     * Delete a project
     */
    public function destroy(Request $request, int $id): JsonResponse
    {
        $project = $this->projectService->find($id, $request->user());

        if (!$project) {
            return response()->json([
                'message' => 'Project not found',
            ], 404);
        }

        $this->projectService->delete($project);

        return response()->json([
            'message' => 'Project deleted successfully',
        ]);
    }

    /**
     * Get project statistics
     */
    public function stats(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $this->projectService->getStats($request->user()),
        ]);
    }
}
