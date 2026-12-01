'use client';

import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useFoodLoop } from '@/context/foodloop-context';

export function ToastBanner() {
    const { toastMessage, dismissToast } = useFoodLoop();

    if (!toastMessage) return null;

    return (
        <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6">
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                <span>{toastMessage}</span>
                <button
                    onClick={dismissToast}
                    className="ml-2 rounded-lg p-1 text-emerald-200 hover:bg-emerald-800 hover:text-white cursor-pointer"
                    aria-label="Dismiss notification"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        </div>
    );
}