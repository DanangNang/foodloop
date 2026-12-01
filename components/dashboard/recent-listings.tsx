'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, Package } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { FoodIllustration } from '@/components/ui/food-illustration';
import {
    DestinationBadge,
    StatusBadge,
} from '@/components/listings/listing-status';
import { Listing } from '@/types/listing';

export function RecentListings({ listings }: { listings: Listing[] }) {
    // Prioritize Nasi Kotak & Roti Sisa Acara plus latest items
    const featured = listings.slice(0, 4);

    return (
        <Card className="p-6">
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                        Recent Surplus
                    </h2>
                    <p className="text-xs text-gray-500">
                        Latest surplus items logged across campus
                    </p>
                </div>
                <Link
                    href="/listings"
                    className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800"
                >
                    View all
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="divide-y divide-gray-100">
                {featured.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div className="flex items-start gap-3.5">
                            <FoodIllustration category={item.image} size="sm" />
                            <div>
                                <Link
                                    href={`/listings/${item.id}`}
                                    className="font-semibold text-gray-900 hover:text-emerald-700"
                                >
                                    {item.name}
                                </Link>
                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                                    <span className="inline-flex items-center gap-1">
                                        <Package className="h-3.5 w-3.5 text-gray-400" />
                                        {item.quantity} {item.unit}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                                        {item.location}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                            <DestinationBadge destination={item.destination} />
                            <StatusBadge status={item.status} />
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}