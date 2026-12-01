import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export function Card({ children, className = '' }: CardProps) {
    return (
        <div
            className={`rounded-2xl border border-gray-200/80 bg-white shadow-xs ${className}`}
        >
            {children}
        </div>
    );
}