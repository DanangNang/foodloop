'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
    ArrowLeft,
    Building2,
    CheckCircle2,
    Clock,
    MapPin,
    Navigation,
    Package,
    Sparkles,
} from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FoodIllustration } from '@/components/ui/food-illustration';
import {
    DestinationBadge,
    StatusBadge,
} from '@/components/listings/listing-status';

export default function ListingDetailPage() {
    const params = useParams<{ id: string }>();
    const { listings, requestPickup } = useFoodLoop();

    const listing = listings.find((item) => item.id === params.id);

    if (!listing) {
        return (
            <Card className="p-8 text-center">
                <h1 className="text-xl font-bold text-gray-900">Listing Not Found</h1>
                <p className="mt-2 text-sm text-gray-600">
                    The surplus item you are looking for does not exist or was removed.
                </p>
                <div className="mt-5">
                    <Link
                        href="/listings"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Surplus Food
                    </Link>
                </div>
            </Card>
        );
    }

    const isAvailable = listing.status === 'Available';

    return (
        <div className="space-y-6">
            <div>
                <Link
                    href="/listings"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-emerald-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Surplus Food
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Main Food Details */}
                <Card className="overflow-hidden lg:col-span-2">
                    <FoodIllustration category={listing.image} size="lg" />

                    <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <DestinationBadge destination={listing.destination} />
                                    <StatusBadge status={listing.status} />
                                </div>
                                <h1 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                                    {listing.name}
                                </h1>
                            </div>

                            <div className="rounded-2xl bg-emerald-50 px-4 py-2.5 text-right">
                                <span className="block text-xs font-medium text-emerald-700">
                                    Quantity
                                </span>
                                <span className="text-xl font-bold text-emerald-900">
                                    {listing.quantity} {listing.unit}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-stone-50 p-4 sm:grid-cols-4">
                            <div>
                                <span className="block text-xs text-gray-500">Condition</span>
                                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gray-900">
                                    <Package className="h-4 w-4 text-emerald-700" />
                                    {listing.condition}
                                </span>
                            </div>
                            <div>
                                <span className="block text-xs text-gray-500">Provider</span>
                                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gray-900">
                                    <Building2 className="h-4 w-4 text-emerald-700" />
                                    {listing.provider}
                                </span>
                            </div>
                            <div>
                                <span className="block text-xs text-gray-500">
                                    Available Until
                                </span>
                                <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-gray-900">
                                    <Clock className="h-4 w-4 text-emerald-700" />
                                    {listing.availableUntil}
                                </span>
                            </div>
                            <div>
                                <span className="block text-xs text-gray-500">Category</span>
                                <span className="mt-1 block text-sm font-semibold text-gray-900">
                                    {listing.type}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <h2 className="text-base font-semibold text-gray-900">
                                Description
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                {listing.description}
                            </p>
                        </div>

                        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                            <div className="text-xs text-emerald-950">
                                <p className="font-semibold">
                                    FoodLoop Destination Match: {listing.destination}
                                </p>
                                <p className="mt-0.5 text-emerald-800">
                                    Matched based on food type ({listing.type}) and current
                                    condition ({listing.condition}) for optimal campus reuse.
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Pickup Information Sidebar */}
                <div className="space-y-4">
                    <Card className="p-6">
                        <h2 className="text-lg font-bold text-gray-900">
                            Pickup Information
                        </h2>

                        <div className="mt-5 space-y-4 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                                <div>
                                    <span className="block text-xs text-gray-500">Location</span>
                                    <span className="font-semibold text-gray-900">
                                        {listing.location}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                                <div>
                                    <span className="block text-xs text-gray-500">
                                        Pickup window
                                    </span>
                                    <span className="font-semibold text-gray-900">
                                        {listing.pickupWindow}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Navigation className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                                <div>
                                    <span className="block text-xs text-gray-500">Distance</span>
                                    <span className="font-semibold text-gray-900">
                                        {listing.distance} km
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-gray-100 pt-5">
                            {isAvailable ? (
                                <Button
                                    onClick={() => requestPickup(listing.id)}
                                    size="lg"
                                    className="w-full"
                                >
                                    Request Pickup
                                </Button>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
                                        <CheckCircle2 className="h-4 w-4" />
                                        {listing.status}
                                    </div>
                                    <Link
                                        href="/pickups"
                                        className="block text-center text-xs font-medium text-emerald-700 hover:underline"
                                    >
                                        Manage in Pickup Management →
                                    </Link>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}