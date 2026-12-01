'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    BarChart3,
    HelpCircle,
    LayoutDashboard,
    PackageSearch,
    PlusCircle,
    Recycle,
    Truck,
} from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';

export const NAV_ITEMS = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Surplus', href: '/listings', icon: PackageSearch },
    { label: 'Create Listing', href: '/create', icon: PlusCircle },
    { label: 'Pickups', href: '/pickups', icon: Truck },
    { label: 'Impact', href: '/impact', icon: BarChart3 },
];

export function Sidebar() {
    const pathname = usePathname();
    const { pickups, setIsHelpOpen } = useFoodLoop();

    const pendingPickupsCount = pickups.filter(
        (p) => p.status === 'Pickup Requested'
    ).length;

    return (
        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-gray-200/80 lg:bg-white">
            {/* Brand Header */}
            <div className="flex items-center gap-3 border-b border-gray-100 px-6 py-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                    <Recycle className="h-5 w-5" />
                </div>
                <div>
                    <span className="block text-lg font-bold tracking-tight text-gray-900">
                        FoodLoop
                    </span>
                    <span className="block text-[11px] font-medium text-emerald-700">
                        Turn Surplus Into Impact.
                    </span>
                </div>
            </div>

            {/* Primary Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Main Navigation">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                        pathname === item.href || pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <span className="flex items-center gap-3">
                                <Icon
                                    className={`h-5 w-5 ${isActive ? 'text-emerald-700' : 'text-gray-400'
                                        }`}
                                />
                                {item.label}
                            </span>
                            {item.href === '/pickups' && pendingPickupsCount > 0 && (
                                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                                    {pendingPickupsCount}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Help & Profile */}
            <div className="space-y-2 border-t border-gray-100 p-4">
                <button
                    onClick={() => setIsHelpOpen(true)}
                    className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 cursor-pointer"
                >
                    <HelpCircle className="h-5 w-5 text-gray-400" />
                    Help & Workflow
                </button>

                <div className="flex items-center gap-3 rounded-xl bg-stone-50 p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-white">
                        PA
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-gray-900">
                            Para Anomali
                        </p>
                        <p className="truncate text-xs text-gray-500">
                            Telkom University
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
}