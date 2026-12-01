export type Destination = 'Human Consumption' | 'Animal Feed' | 'Compost';

export type ListingStatus =
    | 'Available'
    | 'Pickup Requested'
    | 'Confirmed'
    | 'Completed';

export type Condition = 'Fresh' | 'Good' | 'Needs Processing';

export type FoodType =
    | 'Cooked Meal'
    | 'Bread'
    | 'Vegetables'
    | 'Fruits'
    | 'Snacks'
    | 'Other';

export type QuantityUnit = 'kg' | 'portions' | 'boxes' | 'pieces';

export interface Listing {
    id: string;
    name: string;
    type: FoodType;
    quantity: number;
    unit: QuantityUnit;
    condition: Condition;
    destination: Destination;
    location: string;
    pickupWindow: string;
    distance: number;
    availableUntil: string;
    status: ListingStatus;
    provider: string;
    description: string;
    image: string;
    createdAt: string;
}

export type PickupCategory = 'Incoming' | 'My Requests' | 'Completed';

export interface Pickup {
    id: string;
    listingId: string;
    foodName: string;
    quantity: number;
    unit: QuantityUnit;
    pickupTime: string;
    location: string;
    destination: Destination;
    status: ListingStatus;
    category: 'Incoming' | 'My Requests';
    counterparty: string;
    notes?: string;
}

export interface ActivityItem {
    id: string;
    message: string;
    timestamp: string;
    type: 'completed' | 'created' | 'requested' | 'confirmed';
}

export interface WeeklyImpact {
    week: string;
    kg: number;
}

export interface DestinationBreakdownItem {
    destination: Destination;
    percentage: number;
    description: string;
}