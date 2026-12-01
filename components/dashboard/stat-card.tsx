import React from 'react';
import { Card } from '@/components/ui/card';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: React.ReactNode;
}

export function StatCard({ title, value, subtitle, icon }: StatCardProps) {
    return (
        <Card className="p-5 transition-shadow hover:shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        {value}
                    </p>
                    {subtitle && (
                        <p className="mt-1 text-xs font-medium text-emerald-700">
                            {subtitle}
                        </p>
                    )}
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    {icon}
                </div>
            </div>
        </Card>
    );
}