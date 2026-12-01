import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'green' | 'amber' | 'lime' | 'teal' | 'gray';
    className?: string;
}

export function Badge({
    children,
    variant = 'gray',
    className = '',
}: BadgeProps) {
    const styles: Record<NonNullable<BadgeProps['variant']>, string> = {
        green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-800 border-amber-200',
        lime: 'bg-lime-50 text-lime-800 border-lime-200',
        teal: 'bg-teal-50 text-teal-800 border-teal-200',
        gray: 'bg-gray-100 text-gray-700 border-gray-200',
    };

    return (
        <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[variant]} ${className}`}
        >
            {children}
        </span>
    );
}