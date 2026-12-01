'use client';

import React, { useState } from 'react';
import { Truck } from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import { PickupCard } from '@/components/pickups/pickup-card';
import { PickupCategory } from '@/types/listing';

const TABS: PickupCategory[] = ['Incoming', 'My Requests', 'Completed'];

export default function PickupsPage() {
    const { pickups, confirmPickup, completePickup } = useFoodLoop();
    const [activeTab, setActiveTab] = useState<PickupCategory>('Incoming');

    const filteredPickups = pickups.filter((item) => {
        if (activeTab === 'Completed') {
            return item.status === 'Completed';
        }
        return item.category === activeTab && item.status !== 'Completed';
    });

    const getTabCount = (tab: PickupCategory) => {
        if (tab === 'Completed') {
            return pickups.filter((p) => p.status === 'Completed').length;
        }
        return pickups.filter((p) => p.category === tab && p.status !== 'Completed')
            .length;
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Pickup Management
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Confirm incoming requests and complete surplus handoffs.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
                {TABS.map((tab) => {
                    const active = activeTab === tab;
                    const count = getTabCount(tab);

                    return (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${active
                                    ? 'bg-emerald-700 text-white'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            {tab}
                            <span
                                className={`rounded-full px-2 py-0.5 text-xs ${active
                                        ? 'bg-emerald-800 text-emerald-100'
                                        : 'bg-gray-100 text-gray-700'
                                    }`}
                            >
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Pickup Cards List */}
            {filteredPickups.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
                    <Truck className="h-10 w-10 text-gray-400" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">
                        No pickups in {activeTab}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Pickup requests and completed handoffs will appear here.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredPickups.map((pickup) => (
                        <PickupCard
                            key={pickup.id}
                            pickup={pickup}
                            onConfirm={confirmPickup}
                            onComplete={completePickup}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}