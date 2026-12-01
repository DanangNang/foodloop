import React from 'react';
import Link from 'next/link';
import { Clock, MapPin, Navigation, Package } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { FoodIllustration } from '@/components/ui/food-illustration';
import { DestinationBadge, StatusBadge } from './listing-status';
import { Listing } from '@/types/listing';

export function ListingCard({ listing }: { listing: Listing }) {
    return (
        <Card className="flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="relative">
                <FoodIllustration category={listing.image} size="md" />
                <div className="absolute right-3 top-3">
                    <StatusBadge status={listing.status} />
                </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-gray-900">
                            {listing.name}
                        </h3>
                        <span className="shrink-0 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                            {listing.quantity} {listing.unit}
                        </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <DestinationBadge destination={listing.destination} />
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                            <Package className="h-3 w-3 text-gray-500" />
                            Condition: {listing.condition}
                        </span>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-gray-100 pt-3.5 text-xs text-gray-600">
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                                {listing.location}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-gray-700">
                                <Navigation className="h-3 w-3 text-gray-400" />
                                {listing.distance} km
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-gray-400" />
                            <span>Available until: {listing.availableUntil}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-5">
                    <Link
                        href={`/listings/${listing.id}`}
                        className="flex w-full items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </Card>
    );
}