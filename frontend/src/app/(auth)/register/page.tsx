'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AxiosError } from 'axios';

export default function RegisterPage() {
    const { register, isRegistering, registerError } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        register({
            name,
            email,
            password,
            password_confirmation: passwordConfirmation,
        });
    };

    const errors = registerError instanceof AxiosError
        ? registerError.response?.data?.errors || {}
        : {};

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Create an account
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
                Start managing your tasks today
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                    id="name"
                    type="text"
                    label="Full name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors.name?.[0]}
                    required
                    autoComplete="name"
                />

                <Input
                    id="email"
                    type="email"
                    label="Email address"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email?.[0]}
                    required
                    autoComplete="email"
                />

                <Input
                    id="password"
                    type="password"
                    label="Password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={errors.password?.[0]}
                    required
                    autoComplete="new-password"
                />

                <Input
                    id="password_confirmation"
                    type="password"
                    label="Confirm password"
                    placeholder="••••••••"
                    value={passwordConfirmation}
                    onChange={(e) => setPasswordConfirmation(e.target.value)}
                    required
                    autoComplete="new-password"
                />

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={isRegistering}
                >
                    Create account
                </Button>
            </form>

            <p className="mt-8 text-center text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <Link
                    href="/login"
                    className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
                >
                    Sign in
                </Link>
            </p>
        </div>
    );
}
