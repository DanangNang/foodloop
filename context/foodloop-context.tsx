'use client';

import React, { createContext, useContext, useState } from 'react';
import {
    INITIAL_ACTIVITIES,
    INITIAL_LISTINGS,
    INITIAL_PICKUPS,
} from '@/data/mock-listings';
import {
    ActivityItem,
    Condition,
    Destination,
    FoodType,
    Listing,
    Pickup,
    QuantityUnit,
} from '@/types/listing';

export interface CreateListingInput {
    name: string;
    type: FoodType;
    quantity: number;
    unit: QuantityUnit;
    condition: Condition;
    destination: Destination;
    location: string;
    pickupDate: string;
    pickupTime: string;
    notes: string;
    imageUrl?: string;
}

interface ImpactMetrics {
    foodRescuedKg: number;
    wasteDivertedKg: number;
    activeListings: number;
    completedPickups: number;
    communityPartners: number;
}

interface FoodLoopContextValue {
    listings: Listing[];
    pickups: Pickup[];
    activities: ActivityItem[];
    metrics: ImpactMetrics;
    toastMessage: string | null;
    isHelpOpen: boolean;
    setIsHelpOpen: (open: boolean) => void;
    showToast: (message: string) => void;
    dismissToast: () => void;
    createListing: (input: CreateListingInput) => Listing;
    requestPickup: (listingId: string) => void;
    confirmPickup: (pickupId: string) => void;
    completePickup: (pickupId: string) => void;
}

const FoodLoopContext = createContext<FoodLoopContextValue | undefined>(
    undefined
);

function mapFoodTypeToImageKey(type: FoodType): string {
    switch (type) {
        case 'Cooked Meal':
            return 'cooked-meal';
        case 'Bread':
            return 'bread';
        case 'Vegetables':
            return 'vegetables';
        case 'Fruits':
            return 'fruits';
        case 'Snacks':
            return 'snacks';
        default:
            return 'other';
    }
}

function estimateKg(quantity: number, unit: QuantityUnit): number {
    switch (unit) {
        case 'kg':
            return quantity;
        case 'boxes':
        case 'portions':
            return Math.max(1, Math.round(quantity * 0.4));
        case 'pieces':
            return Math.max(1, Math.round(quantity * 0.15));
    }
}

export function FoodLoopProvider({ children }: { children: React.ReactNode }) {
    const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
    const [pickups, setPickups] = useState<Pickup[]>(INITIAL_PICKUPS);
    const [activities, setActivities] =
        useState<ActivityItem[]>(INITIAL_ACTIVITIES);

    // Initialized to match exact baseline prototype figures
    const [metrics, setMetrics] = useState<ImpactMetrics>({
        foodRescuedKg: 128,
        wasteDivertedKg: 94,
        activeListings: 12,
        completedPickups: 34,
        communityPartners: 18,
    });

    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

    const showToast = (message: string) => {
        setToastMessage(message);
        window.setTimeout(() => {
            setToastMessage((prev) => (prev === message ? null : prev));
        }, 4000);
    };

    const dismissToast = () => setToastMessage(null);

    // Future backend integration point: POST /api/listings
    const createListing = (input: CreateListingInput): Listing => {
        const newId = String(Date.now());
        const formattedTime = input.pickupTime || '17:00';
        const formattedDate =
            input.pickupDate && input.pickupDate !== 'Today'
                ? input.pickupDate
                : 'Today';

        const trimmedImage = input.imageUrl?.trim();
        const isValidImage =
            !!trimmedImage &&
            (trimmedImage.startsWith('http://') ||
                trimmedImage.startsWith('https://') ||
                trimmedImage.startsWith('data:image/jpeg') ||
                trimmedImage.startsWith('data:image/jpg') ||
                trimmedImage.startsWith('data:image/png'));

        const resolvedImage = isValidImage
            ? trimmedImage
            : mapFoodTypeToImageKey(input.type);

        const newListing: Listing = {
            id: newId,
            name: input.name.trim(),
            type: input.type,
            quantity: Number(input.quantity),
            unit: input.unit,
            condition: input.condition,
            destination: input.destination,
            location: input.location.trim(),
            pickupWindow: `${formattedTime} - 18:30`,
            distance: 0.5,
            availableUntil: `${formattedDate}, ${formattedTime}`,
            status: 'Available',
            provider: 'Team Para Anomali',
            description:
                input.notes.trim() ||
                `${input.condition} ${input.type.toLowerCase()} surplus ready for ${input.destination.toLowerCase()} pickup.`,
            image: mapFoodTypeToImageKey(input.type),
            createdAt: new Date().toISOString(),
        };

        setListings((prev) => [newListing, ...prev]);
        setMetrics((prev) => ({
            ...prev,
            activeListings: prev.activeListings + 1,
        }));
        setActivities((prev) => [
            {
                id: `act-${Date.now()}`,
                message: `New surplus listing — ${newListing.quantity} ${newListing.unit} ${newListing.name}`,
                timestamp: 'Just now',
                type: 'created',
            },
            ...prev,
        ]);

        showToast('Your surplus has been listed successfully.');
        return newListing;
    };

    // Future backend integration point: POST /api/listings/:id/request
    const requestPickup = (listingId: string) => {
        const target = listings.find((item) => item.id === listingId);
        if (!target || target.status !== 'Available') return;

        setListings((prev) =>
            prev.map((item) =>
                item.id === listingId ? { ...item, status: 'Pickup Requested' } : item
            )
        );

        const newPickup: Pickup = {
            id: `p-${Date.now()}`,
            listingId: target.id,
            foodName: target.name,
            quantity: target.quantity,
            unit: target.unit,
            pickupTime: target.availableUntil,
            location: target.location,
            destination: target.destination,
            status: 'Pickup Requested',
            category: 'My Requests',
            counterparty: target.provider,
            notes: 'Requested via FoodLoop campus portal.',
        };

        setPickups((prev) => [newPickup, ...prev]);
        setActivities((prev) => [
            {
                id: `act-${Date.now()}`,
                message: `Pickup request sent — ${target.name} (${target.quantity} ${target.unit})`,
                timestamp: 'Just now',
                type: 'requested',
            },
            ...prev,
        ]);

        showToast('Pickup requested! Status updated to Pickup Requested.');
    };

    // Future backend integration point: PATCH /api/listings/:id/status
    const confirmPickup = (pickupId: string) => {
        const targetPickup = pickups.find((p) => p.id === pickupId);
        if (!targetPickup) return;

        setPickups((prev) =>
            prev.map((p) => (p.id === pickupId ? { ...p, status: 'Confirmed' } : p))
        );

        setListings((prev) =>
            prev.map((l) =>
                l.id === targetPickup.listingId ? { ...l, status: 'Confirmed' } : l
            )
        );

        setActivities((prev) => [
            {
                id: `act-${Date.now()}`,
                message: `Pickup confirmed — ${targetPickup.foodName}`,
                timestamp: 'Just now',
                type: 'confirmed',
            },
            ...prev,
        ]);

        showToast('Pickup confirmed! Ready for handoff.');
    };

    // Future backend integration point: PATCH /api/listings/:id/status
    const completePickup = (pickupId: string) => {
        const targetPickup = pickups.find((p) => p.id === pickupId);
        if (!targetPickup || targetPickup.status === 'Completed') return;

        const addedKg = estimateKg(targetPickup.quantity, targetPickup.unit);

        setPickups((prev) =>
            prev.map((p) => (p.id === pickupId ? { ...p, status: 'Completed' } : p))
        );

        setListings((prev) =>
            prev.map((l) =>
                l.id === targetPickup.listingId ? { ...l, status: 'Completed' } : l
            )
        );

        setMetrics((prev) => ({
            ...prev,
            foodRescuedKg: prev.foodRescuedKg + addedKg,
            wasteDivertedKg: prev.wasteDivertedKg + Math.max(1, Math.round(addedKg * 0.75)),
            activeListings: Math.max(0, prev.activeListings - 1),
            completedPickups: prev.completedPickups + 1,
        }));

        setActivities((prev) => [
            {
                id: `act-${Date.now()}`,
                message: `Pickup completed — ${targetPickup.quantity} ${targetPickup.unit} ${targetPickup.foodName}`,
                timestamp: 'Just now',
                type: 'completed',
            },
            ...prev,
        ]);

        showToast('Pickup marked as completed! Impact statistics updated.');
    };

    return (
        <FoodLoopContext.Provider
            value={{
                listings,
                pickups,
                activities,
                metrics,
                toastMessage,
                isHelpOpen,
                setIsHelpOpen,
                showToast,
                dismissToast,
                createListing,
                requestPickup,
                confirmPickup,
                completePickup,
            }}
        >
            {children}
        </FoodLoopContext.Provider>
    );
}

export function useFoodLoop() {
    const context = useContext(FoodLoopContext);
    if (!context) {
        throw new Error('useFoodLoop must be used within a FoodLoopProvider');
    }
    return context;
}