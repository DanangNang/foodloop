'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from './sidebar';

export function MobileNav() {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Bottom Navigation"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-2 py-1.5 md:hidden"
        >
            <div className="grid grid-cols-5 gap-1">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                        pathname === item.href || pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-medium transition-colors ${isActive
                                    ? 'bg-emerald-50 text-emerald-800'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            <Icon
                                className={`mb-0.5 h-5 w-5 ${isActive ? 'text-emerald-700' : 'text-gray-400'
                                    }`}
                            />
                            <span className="truncate">
                                {item.label === 'Create Listing' ? 'Create' : item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}