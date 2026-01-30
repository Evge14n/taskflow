<?php

namespace Database\Seeders;

use App\Models\Comment;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        // Create demo user
        $user = User::updateOrCreate(
            ['email' => 'demo@taskflow.com'],
            [
                'name' => 'Demo User',
                'email' => 'demo@taskflow.com',
                'password' => Hash::make('demo123'),
                'role' => 'admin',
                'locale' => 'en',
                'email_verified_at' => now(),
            ]
        );

        // Create projects
        $projects = [
            [
                'name' => 'Website Redesign',
                'description' => 'Complete redesign of the company website with modern UI/UX',
                'color' => '#6366f1',
                'status' => 'active',
            ],
            [
                'name' => 'Mobile App Development',
                'description' => 'Build iOS and Android app using React Native',
                'color' => '#8b5cf6',
                'status' => 'active',
            ],
            [
                'name' => 'API Integration',
                'description' => 'Integrate with third-party payment and analytics APIs',
                'color' => '#ec4899',
                'status' => 'active',
            ],
            [
                'name' => 'Database Migration',
                'description' => 'Migrate legacy database to new schema',
                'color' => '#22c55e',
                'status' => 'archived',
            ],
        ];

        foreach ($projects as $projectData) {
            $project = Project::updateOrCreate(
                ['name' => $projectData['name'], 'user_id' => $user->id],
                array_merge($projectData, ['user_id' => $user->id])
            );

            // Add tasks to each project
            $this->createTasksForProject($project, $user);
        }

        $this->command->info('Demo data created successfully!');
        $this->command->info('Login: demo@taskflow.com / demo123');
    }

    private function createTasksForProject(Project $project, User $user): void
    {
        $tasks = [
            // Website Redesign tasks
            'Website Redesign' => [
                ['title' => 'Design homepage mockup', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(5)],
                ['title' => 'Create component library', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(3)],
                ['title' => 'Implement responsive navigation', 'status' => 'in_progress', 'priority' => 'medium', 'due_date' => now()->addDays(2)],
                ['title' => 'Add dark mode support', 'status' => 'todo', 'priority' => 'medium', 'due_date' => now()->addDays(5)],
                ['title' => 'Performance optimization', 'status' => 'todo', 'priority' => 'low', 'due_date' => now()->addDays(10)],
            ],
            // Mobile App tasks
            'Mobile App Development' => [
                ['title' => 'Setup React Native project', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(7)],
                ['title' => 'Design app architecture', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(4)],
                ['title' => 'Implement authentication flow', 'status' => 'review', 'priority' => 'urgent', 'due_date' => now()],
                ['title' => 'Build dashboard screen', 'status' => 'in_progress', 'priority' => 'high', 'due_date' => now()->addDays(3)],
                ['title' => 'Add push notifications', 'status' => 'todo', 'priority' => 'medium', 'due_date' => now()->addDays(7)],
                ['title' => 'App store submission', 'status' => 'todo', 'priority' => 'high', 'due_date' => now()->addDays(14)],
            ],
            // API Integration tasks
            'API Integration' => [
                ['title' => 'Research payment gateways', 'status' => 'done', 'priority' => 'medium', 'due_date' => now()->subDays(10)],
                ['title' => 'Integrate Stripe API', 'status' => 'in_progress', 'priority' => 'urgent', 'due_date' => now()->addDays(1)],
                ['title' => 'Setup webhook handlers', 'status' => 'todo', 'priority' => 'high', 'due_date' => now()->addDays(4)],
                ['title' => 'Add analytics tracking', 'status' => 'todo', 'priority' => 'low', 'due_date' => now()->addDays(8)],
            ],
            // Database Migration tasks
            'Database Migration' => [
                ['title' => 'Analyze legacy schema', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(20)],
                ['title' => 'Create migration scripts', 'status' => 'done', 'priority' => 'high', 'due_date' => now()->subDays(15)],
                ['title' => 'Test data integrity', 'status' => 'done', 'priority' => 'urgent', 'due_date' => now()->subDays(10)],
                ['title' => 'Execute production migration', 'status' => 'done', 'priority' => 'urgent', 'due_date' => now()->subDays(5)],
            ],
        ];

        $projectTasks = $tasks[$project->name] ?? [];

        foreach ($projectTasks as $taskData) {
            $task = Task::updateOrCreate(
                ['title' => $taskData['title'], 'project_id' => $project->id],
                array_merge($taskData, [
                    'project_id' => $project->id,
                    'user_id' => $user->id,
                    'completed_at' => $taskData['status'] === 'done' ? now() : null,
                ])
            );

            // Add a comment to some tasks
            if (in_array($taskData['status'], ['in_progress', 'review'])) {
                Comment::updateOrCreate(
                    ['task_id' => $task->id, 'user_id' => $user->id],
                    [
                        'content' => 'Working on this task. Should be completed soon!',
                        'task_id' => $task->id,
                        'user_id' => $user->id,
                    ]
                );
            }
        }
    }
}
