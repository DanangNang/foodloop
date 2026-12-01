'use client';

import React from 'react';
import { CheckCircle2, Recycle, Scale, Users } from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import {
    DESTINATION_BREAKDOWN,
    MONTHLY_IMPACT_DATA,
} from '@/data/mock-listings';
import { ImpactStat } from '@/components/impact/impact-stat';
import { ImpactBreakdown } from '@/components/impact/impact-breakdown';
import { MonthlyChart } from '@/components/impact/monthly-chart';

export default function ImpactPage() {
    const { metrics } = useFoodLoop();

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Your Impact
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Every rescued kilogram counts.
                </p>
            </div>

            {/* 4 Impact Statistics */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <ImpactStat
                    label="Food Rescued"
                    value={`${metrics.foodRescuedKg} kg`}
                    helper="Total edible & reusable surplus"
                    icon={<Scale className="h-5 w-5" />}
                />
                <ImpactStat
                    label="Waste Diverted"
                    value={`${metrics.wasteDivertedKg} kg`}
                    helper="Prevented from campus landfill"
                    icon={<Recycle className="h-5 w-5" />}
                />
                <ImpactStat
                    label="Pickups Completed"
                    value={metrics.completedPickups}
                    helper="Successful campus handoffs"
                    icon={<CheckCircle2 className="h-5 w-5" />}
                />
                <ImpactStat
                    label="Active Contributors"
                    value={metrics.communityPartners}
                    helper="Canteens, committees & farms"
                    icon={<Users className="h-5 w-5" />}
                />
            </div>

            {/* Where Surplus Goes + Impact This Month */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ImpactBreakdown items={DESTINATION_BREAKDOWN} />
                <MonthlyChart data={MONTHLY_IMPACT_DATA} />
            </div>
        </div>
    );
}