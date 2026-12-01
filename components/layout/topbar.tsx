'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HelpCircle, Menu, Plus, Recycle, X } from 'lucide-react';
import { NAV_ITEMS } from './sidebar';
import { useFoodLoop } from '@/context/foodloop-context';

export function Topbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const { setIsHelpOpen } = useFoodLoop();

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur-xs lg:hidden">
            <div className="flex items-center justify-between px-4 py-3">
                <Link href="/dashboard" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
                        <Recycle className="h-5 w-5" />
                    </div>
                    <div>
                        <span className="block text-base font-bold text-gray-900">
                            FoodLoop
                        </span>
                        <span className="block text-[10px] font-medium text-emerald-700">
                            Turn Surplus Into Impact.
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-2">
                    <Link
                        href="/create"
                        className="inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800"
                    >
                        <Plus className="h-4 w-4" />
                        Create
                    </Link>
                    <button
                        onClick={() => setMenuOpen((prev) => !prev)}
                        className="rounded-xl border border-gray-200 p-2 text-gray-700 hover:bg-gray-50 cursor-pointer"
                        aria-label="Toggle navigation menu"
                    >
                        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Collapsible Mobile Drawer */}
            {menuOpen && (
                <div className="border-t border-gray-100 bg-white px-4 py-3 shadow-md">
                    <nav className="space-y-1">
                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive =
                                pathname === item.href || pathname.startsWith(`${item.href}/`);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${isActive
                                            ? 'bg-emerald-50 text-emerald-800'
                                            : 'text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    {item.label}
                                </Link>
                            );
                        })}
                        <button
                            onClick={() => {
                                setMenuOpen(false);
                                setIsHelpOpen(true);
                            }}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                        >
                            <HelpCircle className="h-4 w-4" />
                            Help & Workflow
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
}