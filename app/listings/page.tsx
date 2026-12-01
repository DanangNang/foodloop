'use client';

import React, { useMemo, useState } from 'react';
import { PackageSearch } from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import { ListingCard } from '@/components/listings/listing-card';
import {
    ListingFilter,
    SortOption,
} from '@/components/listings/listing-filter';
import { Destination, ListingStatus } from '@/types/listing';

export default function ListingsPage() {
    const { listings } = useFoodLoop();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDestination, setSelectedDestination] = useState<
        'All' | Destination
    >('All');
    const [selectedStatus, setSelectedStatus] = useState<'All' | ListingStatus>(
        'All'
    );
    const [sortBy, setSortBy] = useState<SortOption>('nearest');

    const filteredListings = useMemo(() => {
        const query = searchQuery.toLowerCase().trim();

        const filtered = listings.filter((item) => {
            const matchesQuery =
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.location.toLowerCase().includes(query) ||
                item.provider.toLowerCase().includes(query) ||
                item.type.toLowerCase().includes(query);

            const matchesDestination =
                selectedDestination === 'All' ||
                item.destination === selectedDestination;

            const matchesStatus =
                selectedStatus === 'All' || item.status === selectedStatus;

            return matchesQuery && matchesDestination && matchesStatus;
        });

        return [...filtered].sort((a, b) => {
            if (sortBy === 'nearest') {
                return a.distance - b.distance;
            }
            if (sortBy === 'quantity') {
                return b.quantity - a.quantity;
            }
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
    }, [listings, searchQuery, selectedDestination, selectedStatus, sortBy]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Surplus Food
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Discover available surplus around your community.
                </p>
            </div>

            <ListingFilter
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedDestination={selectedDestination}
                onDestinationChange={setSelectedDestination}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                sortBy={sortBy}
                onSortChange={setSortBy}
            />

            {filteredListings.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
                    <PackageSearch className="h-10 w-10 text-gray-400" />
                    <h3 className="mt-3 text-base font-semibold text-gray-900">
                        No matching surplus found
                    </h3>
                    <p className="mt-1 max-w-sm text-sm text-gray-500">
                        Try adjusting your search keywords or clearing active destination and
                        status filters.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {filteredListings.map((listing) => (
                        <ListingCard key={listing.id} listing={listing} />
                    ))}
                </div>
            )}
        </div>
    );
}