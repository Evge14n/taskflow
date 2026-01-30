'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AxiosError } from 'axios';
import { Sparkles } from 'lucide-react';

export default function LoginPage() {
    const { login, isLoggingIn, loginError } = useAuth();
    const [formData, setFormData] = useState({
        email: 'demo@taskflow.com',
        password: 'demo123',
    });

    const handleInputChange = useCallback((field: 'email' | 'password') => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    }, []);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        login(formData);
    }, [login, formData]);

    const fillDemoCredentials = useCallback(() => {
        setFormData({
            email: 'demo@taskflow.com',
            password: 'demo123',
        });
    }, []);

    const errorMessage = loginError instanceof AxiosError
        ? loginError.response?.data?.message || 'Login failed. Please check your credentials.'
        : null;

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
                Sign in to your account to continue
            </p>

            {/* Demo Banner */}
            <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200 dark:border-indigo-700 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span className="font-semibold text-indigo-900 dark:text-indigo-300">Demo Mode</span>
                </div>
                <p className="text-sm text-indigo-700 dark:text-indigo-400 mb-3">
                    Use the pre-filled demo credentials to explore the app:
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-white/60 dark:bg-black/20 rounded-lg px-3 py-2">
                        <span className="text-gray-500 dark:text-gray-400">Email:</span>
                        <p className="font-mono text-indigo-900 dark:text-indigo-300 text-xs">demo@taskflow.com</p>
                    </div>
                    <div className="bg-white/60 dark:bg-black/20 rounded-lg px-3 py-2">
                        <span className="text-gray-500 dark:text-gray-400">Password:</span>
                        <p className="font-mono text-indigo-900 dark:text-indigo-300">demo123</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="mt-3 w-full text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
                >
                    ↻ Reset to demo credentials
                </button>
            </div>

            {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
                    {errorMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                    id="email"
                    type="email"
                    label="Email address"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange('email')}
                    required
                    autoComplete="email"
                />

                <Input
                    id="password"
                    type="password"
                    label="Password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange('password')}
                    required
                    autoComplete="current-password"
                />

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={isLoggingIn}
                >
                    Sign in
                </Button>
            </form>

            <p className="mt-8 text-center text-gray-600 dark:text-gray-400">
                Don&apos;t have an account?{' '}
                <Link
                    href="/register"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                >
                    Create one
                </Link>
            </p>
        </div>
    );
}
