'use client';

import Link from 'next/link';
import { useAuthStore, useHasHydrated } from '@/lib/auth-store';
import { CheckCircle } from 'lucide-react';

export function NavBar() {
    const { token } = useAuthStore();
    const hasHydrated = useHasHydrated();

    const isAuthenticated = hasHydrated && !!token;

    return (
        <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10" role="navigation" aria-label="Main navigation">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-white" aria-hidden="true" />
                        </div>
                        <span className="text-xl font-bold text-white">TaskFlow</span>
                    </div>
                    <div className="flex items-center gap-4">
                        {isAuthenticated ? (
                            <Link
                                href="/dashboard"
                                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/25"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-gray-300 hover:text-white transition-colors px-4 py-2"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-500/25"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
