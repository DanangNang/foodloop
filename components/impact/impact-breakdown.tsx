import React from 'react';
import { Card } from '@/components/ui/card';
import { DestinationBreakdownItem } from '@/types/listing';

export function ImpactBreakdown({
    items,
}: {
    items: DestinationBreakdownItem[];
}) {
    const barColors: Record<DestinationBreakdownItem['destination'], string> = {
        'Human Consumption': 'bg-emerald-600',
        'Animal Feed': 'bg-amber-500',
        Compost: 'bg-lime-600',
    };

    return (
        <Card className="p-6">
            <div className="mb-5">
                <h2 className="text-lg font-semibold text-gray-900">
                    Where Surplus Goes
                </h2>
                <p className="text-xs text-gray-500">
                    Distribution by circular reuse category
                </p>
            </div>

            {/* Stacked Overview Bar */}
            <div className="mb-6 flex h-3.5 w-full overflow-hidden rounded-full bg-gray-100">
                {items.map((item) => (
                    <div
                        key={item.destination}
                        style={{ width: `${item.percentage}%` }}
                        className={`${barColors[item.destination]} transition-all`}
                        title={`${item.destination}: ${item.percentage}%`}
                    />
                ))}
            </div>

            {/* Individual Breakdown Bars */}
            <div className="space-y-5">
                {items.map((item) => (
                    <div key={item.destination} className="space-y-1.5">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold text-gray-800">
                                {item.destination}
                            </span>
                            <span className="font-bold text-gray-900">
                                {item.percentage}%
                            </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                            <div
                                style={{ width: `${item.percentage}%` }}
                                className={`h-full rounded-full ${barColors[item.destination]}`}
                            />
                        </div>
                        <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                ))}
            </div>
        </Card>
    );
}