"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, Activity, Settings, Zap, ArrowLeftRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SolanaTransaction } from '@/lib/solana/transactions';
import { TransactionList } from '@/components/dashboard/TransactionList';

const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Trading Journal', href: '/journal', icon: BookOpen },
    { name: 'Analytics', href: '/analytics', icon: Activity },
    { name: 'Risk Manager', href: '/risk', icon: Zap },
    { name: 'Transactions', href: '/transactions', icon: ArrowLeftRight },
    { name: 'Settings', href: '/settings', icon: Settings },
];

interface SidebarProps {
    transactions?: SolanaTransaction[];
}

export function Sidebar({ transactions = [] }: SidebarProps) {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-[#0F1115] border-r border-gray-800">
            <div className="flex h-16 items-center px-6 border-b border-gray-800">
                <div className="flex items-center gap-2">
                    <Zap className="h-6 w-6 text-purple-500" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-emerald-400">
                        SolEdge
                    </span>
                </div>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-4">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-200",
                                isActive
                                    ? "bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                                    isActive ? "text-purple-400" : "text-gray-500 group-hover:text-gray-300"
                                )}
                                aria-hidden="true"
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Recent Transactions Section */}
            <div className="flex-1 overflow-hidden flex flex-col border-t border-gray-800">
                <div className="px-4 py-3 border-b border-gray-800/50">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Recent Transactions
                    </h3>
                </div>
                <div className="flex-1 overflow-y-auto px-3 py-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                    <TransactionList transactions={transactions.slice(0, 10)} />
                </div>
            </div>
        </div>
    );
}
