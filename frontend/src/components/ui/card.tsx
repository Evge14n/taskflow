import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass';
}

export function Card({
    className,
    variant = 'default',
    children,
    ...props
}: CardProps) {
    const variants = {
        default:
            'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800',
        glass:
            'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-white/20 dark:border-gray-800/50',
    };

    return (
        <div
            className={cn(
                'rounded-xl shadow-lg',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({
    className,
    children,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn('px-6 py-4 border-b border-gray-200 dark:border-gray-800', className)}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardTitle({
    className,
    children,
    ...props
}: HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cn('text-lg font-semibold text-gray-900 dark:text-white', className)}
            {...props}
        >
            {children}
        </h3>
    );
}

export function CardContent({
    className,
    children,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('px-6 py-4', className)} {...props}>
            {children}
        </div>
    );
}
