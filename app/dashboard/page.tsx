'use client';

import React from 'react';
import Link from 'next/link';
import {
    CheckCircle2,
    Package,
    Plus,
    Scale,
    Users,
} from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import { StatCard } from '@/components/dashboard/stat-card';
import { RecentListings } from '@/components/dashboard/recent-listings';
import { ActivityList } from '@/components/dashboard/activity-list';

export default function DashboardPage() {
    const { listings, activities, metrics } = useFoodLoop();

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Good afternoon, Para Anomali
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Here’s what’s happening with your surplus today.
                    </p>
                </div>

                <Link
                    href="/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-emerald-800"
                >
                    <Plus className="h-4 w-4" />
                    Create Listing
                </Link>
            </div>

            {/* 4 Statistic Cards: Desktop 4 cols, Tablet 2 cols, Mobile 1 col */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Food Rescued"
                    value={`${metrics.foodRescuedKg} kg`}
                    subtitle="+14% from last week"
                    icon={<Scale className="h-5 w-5" />}
                />
                <StatCard
                    title="Active Listings"
                    value={metrics.activeListings}
                    subtitle="Available across campus"
                    icon={<Package className="h-5 w-5" />}
                />
                <StatCard
                    title="Completed Pickups"
                    value={metrics.completedPickups}
                    subtitle="Verified handoffs"
                    icon={<CheckCircle2 className="h-5 w-5" />}
                />
                <StatCard
                    title="Community Partners"
                    value={metrics.communityPartners}
                    subtitle="Canteens, HMSE & farms"
                    icon={<Users className="h-5 w-5" />}
                />
            </div>

            {/* Main Content Grid: Recent Surplus + Recent Activity */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <RecentListings listings={listings} />
                </div>
                <div>
                    <ActivityList activities={activities} />
                </div>
            </div>
        </div>
    );
}