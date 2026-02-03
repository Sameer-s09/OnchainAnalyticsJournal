"use client";

import { ExternalLink, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { SolanaTransaction } from '@/lib/solana/transactions';
import { truncateAddress, getSolscanUrl, formatSOL } from '@/lib/solana/utils';

interface TransactionListProps {
    transactions: SolanaTransaction[];
    loading?: boolean;
}

export function TransactionList({ transactions, loading }: TransactionListProps) {
    if (loading) {
        return (
            <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="glass-panel p-4 rounded-lg animate-pulse">
                        <div className="h-4 bg-indigo-500/20 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-indigo-500/10 rounded w-1/2"></div>
                    </div>
                ))}
            </div>
        );
    }

    if (transactions.length === 0) {
        return (
            <div className="glass-panel p-6 rounded-lg text-center">
                <p className="text-indigo-400/70 text-sm">No transactions found</p>
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {transactions.map((tx) => (
                <a
                    key={tx.signature}
                    href={getSolscanUrl(tx.signature)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel p-3 rounded-lg hover:bg-indigo-500/10 transition-all group block"
                >
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            {/* Transaction Type Icon */}
                            <div className="flex items-center gap-2 mb-1">
                                {tx.type === 'transfer' && (
                                    <ArrowUpRight className="w-4 h-4 text-cyan-400" />
                                )}
                                {tx.type === 'swap' && (
                                    <RefreshCw className="w-4 h-4 text-purple-400" />
                                )}
                                {tx.type === 'unknown' && (
                                    <div className="w-4 h-4 rounded-full bg-indigo-500/30" />
                                )}
                                <span className="text-xs font-mono text-indigo-300 capitalize">
                                    {tx.type}
                                </span>
                            </div>

                            {/* Signature */}
                            <p className="text-xs font-mono text-gray-400 truncate">
                                {truncateAddress(tx.signature, 8)}
                            </p>

                            {/* Amount and Time */}
                            <div className="flex items-center gap-2 mt-1">
                                <span className={`text-sm font-semibold ${tx.status === 'success' ? 'text-cyan-300' : 'text-red-400'
                                    }`}>
                                    {tx.amount > 0 ? formatSOL(tx.amount) : tx.token}
                                </span>
                                <span className="text-xs text-indigo-400/50">•</span>
                                <span className="text-xs text-indigo-400/70">
                                    {format(new Date(tx.timestamp), 'MMM d, HH:mm')}
                                </span>
                            </div>
                        </div>

                        {/* External Link Icon */}
                        <ExternalLink className="w-4 h-4 text-indigo-400/50 group-hover:text-cyan-400 transition-colors flex-shrink-0" />
                    </div>

                    {/* Status Badge */}
                    {tx.status === 'failed' && (
                        <div className="mt-2 inline-block px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded">
                            Failed
                        </div>
                    )}
                </a>
            ))}
        </div>
    );
}
