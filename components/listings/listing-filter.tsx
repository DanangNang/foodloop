'use client';

import React from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { Destination, ListingStatus } from '@/types/listing';

export type SortOption = 'nearest' | 'newest' | 'quantity';

interface ListingFilterProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    selectedDestination: 'All' | Destination;
    onDestinationChange: (value: 'All' | Destination) => void;
    selectedStatus: 'All' | ListingStatus;
    onStatusChange: (value: 'All' | ListingStatus) => void;
    sortBy: SortOption;
    onSortChange: (value: SortOption) => void;
}

const DESTINATIONS: Array<'All' | Destination> = [
    'All',
    'Human Consumption',
    'Animal Feed',
    'Compost',
];

const STATUSES: Array<'All' | ListingStatus> = [
    'All',
    'Available',
    'Pickup Requested',
    'Completed',
];

export function ListingFilter({
    searchQuery,
    onSearchChange,
    selectedDestination,
    onDestinationChange,
    selectedStatus,
    onStatusChange,
    sortBy,
    onSortChange,
}: ListingFilterProps) {
    return (
        <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-xs sm:p-5">
            {/* Search + Sort Row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search surplus food..."
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/60 py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <ArrowUpDown className="h-4 w-4 shrink-0 text-gray-400" />
                    <label htmlFor="sort-select" className="sr-only">
                        Sort by
                    </label>
                    <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value as SortOption)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-700 focus:border-emerald-600 focus:outline-none sm:w-44"
                    >
                        <option value="nearest">Sort: Nearest</option>
                        <option value="newest">Sort: Newest</option>
                        <option value="quantity">Sort: Quantity</option>
                    </select>
                </div>
            </div>

            {/* Destination Filter Pills */}
            <div className="flex flex-col gap-3 border-t border-gray-100 pt-3.5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-medium text-gray-500">
                        Destination:
                    </span>
                    {DESTINATIONS.map((dest) => {
                        const active = selectedDestination === dest;
                        return (
                            <button
                                key={dest}
                                onClick={() => onDestinationChange(dest)}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${active
                                        ? 'bg-emerald-700 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
                                    }`}
                            >
                                {dest}
                            </button>
                        );
                    })}
                </div>

                {/* Status Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-medium text-gray-500">
                        Status:
                    </span>
                    {STATUSES.map((status) => {
                        const active = selectedStatus === status;
                        return (
                            <button
                                key={status}
                                onClick={() => onStatusChange(status)}
                                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${active
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
                                    }`}
                            >
                                {status}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}