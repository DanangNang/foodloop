import React from 'react';
import { Card } from '@/components/ui/card';
import { WeeklyImpact } from '@/types/listing';

export function MonthlyChart({ data }: { data: WeeklyImpact[] }) {
    const maxKg = Math.max(...data.map((d) => d.kg), 50);

    return (
        <Card className="flex flex-col justify-between p-6">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                    Impact This Month
                </h2>
                <p className="text-xs text-gray-500">
                    Weekly rescued food volume across campus (in kg)
                </p>
            </div>

            <div className="grid grid-cols-4 items-end gap-4 pt-4">
                {data.map((item) => {
                    const heightPercent = Math.round((item.kg / maxKg) * 100);

                    return (
                        <div
                            key={item.week}
                            className="flex flex-col items-center gap-2.5"
                        >
                            <span className="text-xs font-bold text-emerald-800">
                                {item.kg} kg
                            </span>
                            <div className="flex h-44 w-full max-w-[64px] items-end rounded-2xl bg-emerald-50/80 p-1.5">
                                <div
                                    style={{ height: `${heightPercent}%` }}
                                    className="w-full rounded-xl bg-emerald-600 transition-all duration-300 hover:bg-emerald-700"
                                />
                            </div>
                            <span className="text-xs font-medium text-gray-600">
                                {item.week}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 rounded-xl bg-stone-50 px-4 py-3 text-xs text-gray-600">
                Consistent week-over-week growth driven by campus canteen & HMSE
                event participation.
            </div>
        </Card>
    );
}