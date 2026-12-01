import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Destination, ListingStatus } from '@/types/listing';

export function StatusBadge({ status }: { status: ListingStatus }) {
    const variantMap: Record<
        ListingStatus,
        'green' | 'amber' | 'teal' | 'gray'
    > = {
        Available: 'green',
        'Pickup Requested': 'amber',
        Confirmed: 'teal',
        Completed: 'gray',
    };

    return <Badge variant={variantMap[status]}>{status}</Badge>;
}

export function DestinationBadge({
    destination,
}: {
    destination: Destination;
}) {
    const variantMap: Record<Destination, 'green' | 'amber' | 'lime'> = {
        'Human Consumption': 'green',
        'Animal Feed': 'amber',
        Compost: 'lime',
    };

    return <Badge variant={variantMap[destination]}>{destination}</Badge>;
}