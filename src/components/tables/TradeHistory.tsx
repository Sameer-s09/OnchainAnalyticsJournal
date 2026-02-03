"use client";

import { Trade } from '@/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { format } from 'date-fns';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

interface TradeHistoryTableProps {
    trades: Trade[];
}

export function TradeHistoryTable({ trades }: TradeHistoryTableProps) {
    return (
        <div className="overflow-hidden rounded-xl border border-gray-800 bg-[#0F1115]/50 backdrop-blur-sm">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <h3 className="font-semibold text-white">Recent Trades</h3>
                <button className="text-sm text-purple-400 hover:text-purple-300">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-900/50 text-gray-400">
                        <tr>
                            <th className="px-6 py-3 font-medium">Symbol</th>
                            <th className="px-6 py-3 font-medium">Side</th>
                            <th className="px-6 py-3 font-medium">Entry Price</th>
                            <th className="px-6 py-3 font-medium">Exit Price</th>
                            <th className="px-6 py-3 font-medium">Size</th>
                            <th className="px-6 py-3 font-medium">PnL</th>
                            <th className="px-6 py-3 font-medium">Time</th>
                            <th className="px-6 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {trades.map((trade) => {
                            const isWin = (trade.pnl || 0) > 0;
                            return (
                                <tr key={trade.id} className="hover:bg-gray-800/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{trade.symbol}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${trade.side === 'long'
                                                ? 'bg-emerald-500/10 text-emerald-400'
                                                : 'bg-rose-500/10 text-rose-400'
                                            }`}>
                                            {trade.side.toUpperCase()} {trade.leverage}x
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-300">{formatCurrency(trade.entryPrice)}</td>
                                    <td className="px-6 py-4 text-gray-300">{trade.exitPrice ? formatCurrency(trade.exitPrice) : '-'}</td>
                                    <td className="px-6 py-4 text-gray-300">{formatCurrency(trade.size)}</td>
                                    <td className="px-6 py-4">
                                        <div className={`flex items-center gap-1 font-medium ${isWin ? 'text-emerald-400' : 'text-rose-400'}`}>
                                            {isWin ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                            {trade.pnl ? formatCurrency(trade.pnl) : '-'}
                                            <span className="text-xs opacity-70">
                                                ({formatPercentage((trade.pnlPercentage || 0))})
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {format(new Date(trade.closeTime || trade.openTime), 'MMM dd HH:mm')}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-500 hover:text-white">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
