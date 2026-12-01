'use client';

import React, { useState } from 'react';
import {
    Apple,
    Coffee,
    Cookie,
    Croissant,
    Leaf,
    UtensilsCrossed,
} from 'lucide-react';

interface FoodIllustrationProps {
    category: string;
    alt?: string;
    size?: 'sm' | 'md' | 'lg';
}

export function FoodIllustration({
    category,
    alt = 'Surplus food photo',
    size = 'md',
}: FoodIllustrationProps) {
    const [imgError, setImgError] = useState(false);

    const isImageSrc =
        typeof category === 'string' &&
        (category.startsWith('http://') ||
            category.startsWith('https://') ||
            category.startsWith('data:image/'));

    if (isImageSrc && !imgError) {
        const dimensionClass =
            size === 'sm'
                ? 'h-12 w-12 rounded-xl'
                : size === 'lg'
                    ? 'h-60 w-full rounded-2xl'
                    : 'h-40 w-full rounded-t-2xl';

        return (
            <div
                className={`relative overflow-hidden bg-stone-100 ${dimensionClass} ${size !== 'sm' ? 'border-b border-gray-100' : ''
                    }`}
            >
                <img
                    src={category}
                    alt={alt}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                />
            </div>
        );
    }

    const fallbackConfig: Record<
        string,
        { bg: string; iconColor: string; label: string; Icon: React.ElementType }
    > = {
        bread: {
            bg: 'bg-amber-50',
            iconColor: 'text-amber-700',
            label: 'Bakery & Bread',
            Icon: Croissant,
        },
        'cooked-meal': {
            bg: 'bg-emerald-50',
            iconColor: 'text-emerald-700',
            label: 'Prepared Meal',
            Icon: UtensilsCrossed,
        },
        vegetables: {
            bg: 'bg-lime-50',
            iconColor: 'text-lime-700',
            label: 'Fresh Produce',
            Icon: Leaf,
        },
        fruits: {
            bg: 'bg-orange-50',
            iconColor: 'text-orange-700',
            label: 'Fresh Fruits',
            Icon: Apple,
        },
        snacks: {
            bg: 'bg-teal-50',
            iconColor: 'text-teal-700',
            label: 'Event Snacks',
            Icon: Cookie,
        },
        other: {
            bg: 'bg-stone-100',
            iconColor: 'text-stone-700',
            label: 'Organic Surplus',
            Icon: Coffee,
        },
    };

    const current = fallbackConfig[category] || fallbackConfig.other;
    const Icon = current.Icon;

    if (size === 'sm') {
        return (
            <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${current.bg}`}
            >
                <Icon className={`h-6 w-6 ${current.iconColor}`} />
            </div>
        );
    }

    return (
        <div
            className={`relative flex w-full flex-col items-center justify-center ${size === 'lg' ? 'h-60 rounded-2xl' : 'h-40 rounded-t-2xl'
                } ${current.bg} border-b border-gray-100`}
        >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 shadow-xs">
                <Icon className={`h-7 w-7 ${current.iconColor}`} />
            </div>
            <span className="mt-2.5 text-xs font-medium text-gray-600">
                {current.label}
            </span>
        </div>
    );
}