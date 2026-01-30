import Link from "next/link";
import {
  CheckCircle,
  Clock,
  BarChart3,
  Users,
  Zap,
  ArrowRight
} from "lucide-react";
import { NavBar } from "@/components/navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Navigation */}
      <header>
        <NavBar />
      </header>

      <main id="main-content" role="main">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4" aria-labelledby="hero-title">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-yellow-400" aria-hidden="true" />
              <span className="text-sm text-gray-300">Built with Laravel + Next.js</span>
            </div>

            {/* Hero Image for LCP */}
            <div className="relative w-full max-w-3xl mx-auto mb-8 aspect-video">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl blur-3xl" />
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-white/10 p-8 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4 w-full">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="w-8 h-8 bg-green-500/20 rounded-lg mb-2 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="h-2 bg-white/10 rounded w-3/4 mb-2" />
                    <div className="h-2 bg-white/5 rounded w-1/2" />
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="w-8 h-8 bg-blue-500/20 rounded-lg mb-2 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="h-2 bg-white/10 rounded w-full mb-2" />
                    <div className="h-2 bg-white/5 rounded w-2/3" />
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="w-8 h-8 bg-purple-500/20 rounded-lg mb-2 flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-400" />
                    </div>
                    <div className="h-2 bg-white/10 rounded w-5/6 mb-2" />
                    <div className="h-2 bg-white/5 rounded w-1/3" />
                  </div>
                </div>
              </div>
            </div>

            <h1 id="hero-title" className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Manage Tasks with
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Modern Simplicity
              </span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              A professional task management system that helps teams organize projects,
              track progress, and deliver results faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-2xl shadow-indigo-500/30"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
              >
                View Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4" aria-labelledby="features-title">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 id="features-title" className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Everything You Need to Stay Productive
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Powerful features designed for modern teams
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {[
                {
                  icon: CheckCircle,
                  title: "Task Management",
                  description: "Create, organize, and track tasks with ease. Set priorities, due dates, and assignees.",
                  gradient: "from-green-500 to-emerald-600",
                },
                {
                  icon: BarChart3,
                  title: "Project Tracking",
                  description: "Monitor project progress with visual indicators and real-time statistics.",
                  gradient: "from-blue-500 to-cyan-600",
                },
                {
                  icon: Users,
                  title: "Team Collaboration",
                  description: "Assign tasks, add comments, and collaborate seamlessly with your team.",
                  gradient: "from-purple-500 to-pink-600",
                },
                {
                  icon: Clock,
                  title: "Due Date Reminders",
                  description: "Never miss a deadline with smart reminders and overdue task alerts.",
                  gradient: "from-orange-500 to-red-600",
                },
                {
                  icon: Zap,
                  title: "Fast & Responsive",
                  description: "Built with performance in mind. Instant updates with real-time data sync.",
                  gradient: "from-yellow-500 to-orange-600",
                },
                {
                  icon: BarChart3,
                  title: "Analytics Dashboard",
                  description: "Get insights into your productivity with comprehensive analytics.",
                  gradient: "from-indigo-500 to-purple-600",
                },
              ].map((feature, index) => (
                <article
                  key={index}
                  className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                  role="listitem"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-20 px-4 border-t border-white/10" aria-labelledby="tech-title">
          <div className="max-w-7xl mx-auto text-center">
            <h2 id="tech-title" className="text-2xl font-semibold text-white mb-8">
              Built with Modern Technology
            </h2>
            <div className="flex flex-wrap justify-center gap-6 text-gray-400">
              {["Laravel 12", "Next.js 14", "React Query", "Tailwind CSS", "TypeScript", "SQLite/MySQL"].map(
                (tech, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-white/5 rounded-lg border border-white/10"
                  >
                    {tech}
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10" role="contentinfo">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>© 2026 TaskFlow. Built by Євген М. for portfolio demonstration.</p>
        </div>
      </footer>
    </div>
  );
}
