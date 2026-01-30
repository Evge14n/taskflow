import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex">
            {/* Left side - Auth Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white dark:bg-slate-900">
                <div className="w-full max-w-md">
                    <Link href="/" className="flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            TaskFlow
                        </span>
                    </Link>
                    {children}
                </div>
            </div>

            {/* Right side - Decorative */}
            <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 items-center justify-center p-12">
                <div className="max-w-lg text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Manage your tasks efficiently
                    </h2>
                    <p className="text-white/80 text-lg mb-8">
                        Join thousands of teams who use TaskFlow to organize their work and
                        deliver projects on time.
                    </p>
                    <div className="grid grid-cols-3 gap-6 text-white/90">
                        <div>
                            <div className="text-3xl font-bold">10k+</div>
                            <div className="text-sm text-white/60">Active Users</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">500k+</div>
                            <div className="text-sm text-white/60">Tasks Complete</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">99.9%</div>
                            <div className="text-sm text-white/60">Uptime</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
