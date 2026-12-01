'use client';

import React from 'react';
import {
    CheckCircle2,
    Clock,
    MapPin,
    Package,
    UserCheck,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    DestinationBadge,
    StatusBadge,
} from '@/components/listings/listing-status';
import { Pickup } from '@/types/listing';

interface PickupCardProps {
    pickup: Pickup;
    onConfirm: (id: string) => void;
    onComplete: (id: string) => void;
}

export function PickupCard({
    pickup,
    onConfirm,
    onComplete,
}: PickupCardProps) {
    return (
        <Card className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-base font-bold text-gray-900">
                            {pickup.foodName}
                        </h3>
                        <span className="rounded-lg bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-800">
                            {pickup.quantity} {pickup.unit}
                        </span>
                        <StatusBadge status={pickup.status} />
                        <DestinationBadge destination={pickup.destination} />
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-gray-600">
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-emerald-700" />
                            Pickup: <strong className="font-medium">{pickup.pickupTime}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                            {pickup.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <UserCheck className="h-3.5 w-3.5 text-gray-400" />
                            {pickup.category === 'Incoming' ? 'Recipient:' : 'Provider:'}{' '}
                            {pickup.counterparty}
                        </span>
                    </div>

                    {pickup.notes && (
                        <p className="text-xs text-gray-500">Note: {pickup.notes}</p>
                    )}
                </div>

                {/* Action Controls */}
                <div className="flex shrink-0 items-center gap-2">
                    {pickup.status === 'Pickup Requested' && (
                        <Button onClick={() => onConfirm(pickup.id)} size="sm">
                            Confirm Pickup
                        </Button>
                    )}

                    {pickup.status === 'Confirmed' && (
                        <Button
                            onClick={() => onComplete(pickup.id)}
                            variant="secondary"
                            size="sm"
                        >
                            <CheckCircle2 className="h-4 w-4" />
                            Mark as Completed
                        </Button>
                    )}

                    {pickup.status === 'Completed' && (
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600">
                            <Package className="h-4 w-4 text-emerald-700" />
                            Handoff Done
                        </span>
                    )}
                </div>
            </div>
        </Card>
    );
}