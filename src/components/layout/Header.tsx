"use client";

import { Bell, Search, Calendar, ChevronDown } from 'lucide-react';

interface HeaderProps {
    period: number; // Days
    setPeriod: (days: number) => void;
}

export function Header({ period, setPeriod }: HeaderProps) {
    return (
        <header className="flex h-16 items-center justify-between border-b border-gray-800 bg-[#0F1115]/50 px-6 backdrop-blur-sm z-10 sticky top-0">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-white">Dashboard Overview</h1>
            </div>

            <div className="flex items-center gap-4">
                {/* Date Range Picker Mock */}
                <div className="flex bg-gray-900/50 rounded-lg border border-gray-800 p-1">
                    {[7, 30, 90].map((days) => (
                        <button
                            key={days}
                            onClick={() => setPeriod(days)}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${period === days
                                    ? 'bg-gray-800 text-white shadow-sm'
                                    : 'text-gray-500 hover:text-gray-300'
                                }`}
                        >
                            {days}D
                        </button>
                    ))}
                </div>

                <div className="h-6 w-px bg-gray-800" />

                <button className="rounded-full p-2 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-500 border border-[#0F1115]" />
                </button>

                <div className="flex items-center gap-3 pl-2">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-emerald-500 p-[1px]">
                        <div className="h-full w-full rounded-full bg-[#0F1115]" />
                    </div>
                </div>
            </div>
        </header>
    );
}
