import React from 'react';
import { Card } from '@/components/ui/card';

interface ImpactStatProps {
    label: string;
    value: string | number;
    helper: string;
    icon: React.ReactNode;
}

export function ImpactStat({ label, value, helper, icon }: ImpactStatProps) {
    return (
        <Card className="p-5">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">{label}</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    {icon}
                </div>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                {value}
            </p>
            <p className="mt-1 text-xs text-gray-500">{helper}</p>
        </Card>
    );
}