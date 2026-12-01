'use client';

import React from 'react';
import { ArrowRight, Leaf, Recycle, Sprout, Utensils } from 'lucide-react';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';
import { MobileNav } from './mobile-nav';
import { ToastBanner } from '@/components/ui/toast';
import { Modal } from '@/components/ui/modal';
import { useFoodLoop } from '@/context/foodloop-context';

export function AppShell({ children }: { children: React.ReactNode }) {
    const { isHelpOpen, setIsHelpOpen } = useFoodLoop();

    return (
        <div className="min-h-screen bg-[#F8FAF8] text-gray-900">
            <Sidebar />
            <Topbar />

            <main className="pb-24 md:pb-12 lg:pl-64">
                <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                    {children}
                </div>
            </main>

            <MobileNav />
            <ToastBanner />

            <Modal
                isOpen={isHelpOpen}
                onClose={() => setIsHelpOpen(false)}
                title="How FoodLoop Works"
            >
                <div className="space-y-4 text-sm text-gray-600">
                    <p>
                        <strong className="text-gray-900">FoodLoop</strong> by Team Para
                        Anomali connects campus canteens, student organizations, and event
                        committees with community partners to prevent food waste.
                    </p>

                    <div className="rounded-xl bg-emerald-50/70 p-4 text-emerald-950">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
                            Circular Campus Flow
                        </p>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
                            <span className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                                List Surplus
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />
                            <span className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                                Match Destination
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />
                            <span className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                                Request & Confirm Pickup
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />
                            <span className="rounded-lg bg-white px-2.5 py-1 shadow-2xs">
                                Track Impact
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <div className="flex items-start gap-2.5">
                            <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                            <p>
                                <strong className="text-gray-900">Human Consumption:</strong>{' '}
                                Fresh, hygienic meals and snacks shared with students or local
                                communities.
                            </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                            <p>
                                <strong className="text-gray-900">Animal Feed:</strong> Safe
                                unsold bakery items and rice distributed to local livestock
                                farmers.
                            </p>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Sprout className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
                            <p>
                                <strong className="text-gray-900">Compost:</strong> Vegetable
                                trimmings, fruit peels, and coffee grounds processed into
                                organic fertilizer.
                            </p>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}