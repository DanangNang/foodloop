'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImagePlus, Leaf, Sparkles, Sprout, Utensils, X } from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Condition,
    Destination,
    FoodType,
    QuantityUnit,
} from '@/types/listing';

const FOOD_TYPES: FoodType[] = [
    'Cooked Meal',
    'Bread',
    'Vegetables',
    'Fruits',
    'Snacks',
    'Other',
];

const UNITS: QuantityUnit[] = ['kg', 'portions', 'boxes', 'pieces'];

const CONDITIONS: Condition[] = ['Fresh', 'Good', 'Needs Processing'];

const DESTINATION_OPTIONS: Array<{
    value: Destination;
    title: string;
    description: string;
    Icon: React.ElementType;
}> = [
        {
            value: 'Human Consumption',
            title: 'Human Consumption',
            description: 'For food that is still safe and suitable for people.',
            Icon: Utensils,
        },
        {
            value: 'Animal Feed',
            title: 'Animal Feed',
            description:
                'For food that is no longer suitable for human consumption but may be processed as animal feed.',
            Icon: Leaf,
        },
        {
            value: 'Compost',
            title: 'Compost',
            description: 'For organic material suitable for composting.',
            Icon: Sprout,
        },
    ];

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function getSuggestedDestination(
    condition: Condition,
    foodType: FoodType
): Destination {
    if (condition === 'Needs Processing' || foodType === 'Vegetables') {
        return 'Compost';
    }
    if (condition === 'Good' && foodType === 'Bread') {
        return 'Animal Feed';
    }
    return 'Human Consumption';
}

export default function CreateListingPage() {
    const router = useRouter();
    const { createListing } = useFoodLoop();

    const [name, setName] = useState('');
    const [type, setType] = useState<FoodType>('Cooked Meal');
    const [quantity, setQuantity] = useState('10');
    const [unit, setUnit] = useState<QuantityUnit>('portions');
    const [condition, setCondition] = useState<Condition>('Fresh');
    const [destination, setDestination] =
        useState<Destination>('Human Consumption');
    const [imageData, setImageData] = useState('');
    const [fileName, setFileName] = useState('');
    const [location, setLocation] = useState('');
    const [pickupDate, setPickupDate] = useState('2026-11-30');
    const [pickupTime, setPickupTime] = useState('17:00');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const suggestedDestination = getSuggestedDestination(condition, type);

    const handleConditionChange = (nextCondition: Condition) => {
        setCondition(nextCondition);
        setDestination(getSuggestedDestination(nextCondition, type));
    };

    const handleTypeChange = (nextType: FoodType) => {
        setType(nextType);
        setDestination(getSuggestedDestination(condition, nextType));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const lowerName = file.name.toLowerCase();
        const isJpgOrPng =
            ALLOWED_MIME_TYPES.includes(file.type.toLowerCase()) ||
            lowerName.endsWith('.jpg') ||
            lowerName.endsWith('.jpeg') ||
            lowerName.endsWith('.png');

        if (!isJpgOrPng) {
            setErrors((prev) => ({
                ...prev,
                image: 'Only JPG or PNG image files are allowed.',
            }));
            e.target.value = '';
            return;
        }

        if (file.size > MAX_FILE_SIZE_BYTES) {
            setErrors((prev) => ({
                ...prev,
                image: 'File size must be 5 MB or smaller.',
            }));
            e.target.value = '';
            return;
        }

        setErrors((prev) => ({ ...prev, image: '' }));
        setFileName(file.name);

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                setImageData(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleRemovePhoto = () => {
        setImageData('');
        setFileName('');
        setErrors((prev) => ({ ...prev, image: '' }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const nextErrors: Record<string, string> = {};

        if (!name.trim()) {
            nextErrors.name = 'Please enter the food name.';
        }
        if (!quantity || Number(quantity) <= 0) {
            nextErrors.quantity = 'Quantity must be greater than 0.';
        }
        if (!location.trim()) {
            nextErrors.location = 'Please provide a campus pickup location.';
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            return;
        }

        createListing({
            name,
            type,
            quantity: Number(quantity),
            unit,
            condition,
            destination,
            location,
            pickupDate,
            pickupTime,
            notes,
            imageUrl: imageData,
        });

        router.push('/listings');
    };

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Create Surplus Listing
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                    Tell the community what surplus food you have.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Section 1: Food Information */}
                <Card className="space-y-5 p-6">
                    <h2 className="text-base font-semibold text-gray-900">
                        Food Information
                    </h2>

                    <Input
                        id="food-name"
                        label="Food Name"
                        placeholder="e.g. Fried Rice"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        error={errors.name}
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="space-y-1.5">
                            <label
                                htmlFor="food-type"
                                className="block text-sm font-medium text-gray-800"
                            >
                                Food Type
                            </label>
                            <select
                                id="food-type"
                                value={type}
                                onChange={(e) => handleTypeChange(e.target.value as FoodType)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                            >
                                {FOOD_TYPES.map((ft) => (
                                    <option key={ft} value={ft}>
                                        {ft}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Input
                            id="quantity"
                            label="Quantity"
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => {
                                setQuantity(e.target.value);
                                if (errors.quantity) setErrors({ ...errors, quantity: '' });
                            }}
                            error={errors.quantity}
                        />

                        <div className="space-y-1.5">
                            <label
                                htmlFor="unit"
                                className="block text-sm font-medium text-gray-800"
                            >
                                Unit
                            </label>
                            <select
                                id="unit"
                                value={unit}
                                onChange={(e) => setUnit(e.target.value as QuantityUnit)}
                                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-emerald-600 focus:outline-none"
                            >
                                {UNITS.map((u) => (
                                    <option key={u} value={u}>
                                        {u}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Condition Selector */}
                    <div className="space-y-2">
                        <span className="block text-sm font-medium text-gray-800">
                            Condition
                        </span>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {CONDITIONS.map((cond) => {
                                const active = condition === cond;
                                return (
                                    <button
                                        key={cond}
                                        type="button"
                                        onClick={() => handleConditionChange(cond)}
                                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${active
                                                ? 'border-emerald-700 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-700/20'
                                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        {cond}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Add Surplus Photo (JPG / PNG) */}
                    <div className="space-y-3 border-t border-gray-100 pt-4">
                        <label
                            htmlFor="surplus-photo"
                            className="flex items-center gap-2 text-sm font-medium text-gray-800"
                        >
                            <ImagePlus className="h-4 w-4 text-emerald-700" />
                            Surplus Photo (JPG or PNG)
                        </label>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <input
                                id="surplus-photo"
                                type="file"
                                accept="image/jpeg,image/png,.jpg,.jpeg,.png"
                                onChange={handleFileChange}
                                className="block w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm text-gray-700 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-emerald-800 hover:file:bg-emerald-100 cursor-pointer"
                            />
                            {imageData && (
                                <button
                                    type="button"
                                    onClick={handleRemovePhoto}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 cursor-pointer"
                                >
                                    <X className="h-3.5 w-3.5" />
                                    Remove
                                </button>
                            )}
                        </div>

                        <p className="text-xs text-gray-500">
                            Supported formats: JPG, JPEG, PNG (max 5 MB).
                        </p>

                        {errors.image && (
                            <p className="text-xs text-red-600">{errors.image}</p>
                        )}

                        {imageData && (
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-stone-50 p-2">
                                <img
                                    src={imageData}
                                    alt={fileName || 'Surplus photo preview'}
                                    className="h-44 w-full rounded-xl object-cover"
                                />
                                {fileName && (
                                    <p className="mt-1.5 px-1 text-xs text-gray-600">
                                        Selected: <span className="font-medium">{fileName}</span>
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </Card>

                {/* Section 2: Destination Cards */}
                <Card className="space-y-4 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="text-base font-semibold text-gray-900">
                            Destination
                        </h2>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
                            FoodLoop Suggestion: {suggestedDestination}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                        {DESTINATION_OPTIONS.map((opt) => {
                            const Icon = opt.Icon;
                            const selected = destination === opt.value;

                            return (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setDestination(opt.value)}
                                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer ${selected
                                            ? 'border-emerald-700 bg-emerald-50/70 ring-2 ring-emerald-700/20'
                                            : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50'
                                        }`}
                                >
                                    <div
                                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${selected
                                                ? 'bg-emerald-700 text-white'
                                                : 'bg-gray-100 text-gray-600'
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </div>
                                    <span className="mt-3 text-sm font-bold text-gray-900">
                                        {opt.title}
                                    </span>
                                    <span className="mt-1 text-xs leading-relaxed text-gray-600">
                                        {opt.description}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </Card>

                {/* Section 3: Pickup Information */}
                <Card className="space-y-5 p-6">
                    <h2 className="text-base font-semibold text-gray-900">
                        Pickup Information
                    </h2>

                    <Input
                        id="location"
                        label="Location"
                        placeholder="e.g. Canteen Building A"
                        value={location}
                        onChange={(e) => {
                            setLocation(e.target.value);
                            if (errors.location) setErrors({ ...errors, location: '' });
                        }}
                        error={errors.location}
                    />

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input
                            id="pickup-date"
                            label="Pickup Date"
                            type="date"
                            value={pickupDate}
                            onChange={(e) => setPickupDate(e.target.value)}
                        />
                        <Input
                            id="pickup-time"
                            label="Pickup Time"
                            type="time"
                            value={pickupTime}
                            onChange={(e) => setPickupTime(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="notes"
                            className="block text-sm font-medium text-gray-800"
                        >
                            Additional Notes
                        </label>
                        <textarea
                            id="notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Packaging details, contact person, or gate instructions..."
                            className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                        />
                    </div>
                </Card>

                <div className="flex items-center justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push('/listings')}
                    >
                        Cancel
                    </Button>
                    <Button type="submit" size="lg">
                        Create Listing
                    </Button>
                </div>
            </form>
        </div>
    );
}