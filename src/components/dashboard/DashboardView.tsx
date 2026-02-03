"use client";

import { useEffect, useState, useMemo } from 'react';
import { generateMockTrades, calculateCumulativePnL } from '@/lib/mockData';
import { calculatePortfolioStats } from '@/lib/analytics';
import { Trade, PortfolioStats } from '@/types';
import { fetchAndParseTransactions, SolanaTransaction } from '@/lib/solana/transactions';
import { TransactionList } from '@/components/dashboard/TransactionList';
import { CircularStatsCard } from '@/components/dashboard/CircularStatsCard';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { PnLChart } from '@/components/charts/PnLChart';
import { CompositionChart } from '@/components/charts/CompositionChart';
import { TradeHistoryTable } from '@/components/tables/TradeHistory';
import { formatCurrency, formatPercentage } from '@/lib/utils';
import { Wallet, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';

interface DashboardViewProps {
    address: string;
    onDisconnect: () => void;
}

export function DashboardView({ address, onDisconnect }: DashboardViewProps) {
    const [allTrades, setTrades] = useState<Trade[]>([]);
    const [filteredTrades, setFilteredTrades] = useState<Trade[]>([]);
    const [stats, setStats] = useState<PortfolioStats | null>(null);
    const [period, setPeriod] = useState(30);
    const [solanaTransactions, setSolanaTransactions] = useState<SolanaTransaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            setError(null);
            try {
                // Fetch real Solana transactions (reduced limit to avoid rate limiting)
                const transactions = await fetchAndParseTransactions(address, 20);
                setSolanaTransactions(transactions);

                // For now, still use mock data for trades (until we have full parser)
                // In production, you'd convert transactions to Trade format
                const seed = address.length;
                const data = generateMockTrades(300 + (seed % 50));
                setTrades(data);
            } catch (err) {
                console.error('Error fetching transactions:', err);
                setError('Failed to fetch transaction data');
                // Fallback to mock data
                const seed = address.length;
                const data = generateMockTrades(300 + (seed % 50));
                setTrades(data);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [address]);

    useEffect(() => {
        // Filter trades based on period
        const cutoff = Date.now() - (period * 24 * 60 * 60 * 1000);
        const filtered = allTrades.filter(t => t.closeTime! > cutoff);
        setFilteredTrades(filtered);
        setStats(calculatePortfolioStats(filtered));
    }, [allTrades, period]);

    const chartData = useMemo(() => {
        return calculateCumulativePnL(filteredTrades);
    }, [filteredTrades]);

    if (!stats) return null;

    const winLossData = [
        { name: 'Wins', value: stats.longsWon + stats.shortsWon, color: '#10b981' },
        { name: 'Losses', value: stats.longsLost + stats.shortsLost, color: '#f43f5e' },
    ];

    const longShortData = [
        { name: 'Longs', value: stats.longsWon + stats.longsLost, color: '#8b5cf6' },
        { name: 'Shorts', value: stats.shortsWon + stats.shortsLost, color: '#3b82f6' },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-[#050508]">
            {/* Sidebar applied only to Dashboard View */}
            <Sidebar transactions={solanaTransactions} />

            <div className="flex flex-1 flex-col overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                <Header period={period} setPeriod={setPeriod} />

                {/* Sub-header for User Context */}
                <div className="px-6 py-2 border-b border-gray-800 bg-[#0F1115]/30 flex justify-between items-center backdrop-blur-md">
                    <div className="flex items-center gap-2 text-sm text-gray-400 font-mono">
                        <span className="text-gray-500">Viewing:</span>
                        <span className="text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">{address}</span>
                    </div>
                    <button onClick={onDisconnect} className="text-xs text-gray-500 hover:text-white transition-colors">
                        Disconnect
                    </button>
                </div>

                <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
                    <div className="mx-auto max-w-7xl space-y-6">
                        {/* Circular Stats Grid */}
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                            <CircularStatsCard
                                title="Win Rate"
                                percentage={stats.winRate}
                                value={formatPercentage(stats.winRate)}
                                color="cyan"
                            />
                            <CircularStatsCard
                                title="Profit Factor"
                                percentage={Math.min(stats.profitFactor * 20, 100)}
                                value={stats.profitFactor.toFixed(2)}
                                color="purple"
                            />
                            <CircularStatsCard
                                title="Total PnL"
                                percentage={stats.totalPnL > 0 ? 75 : 25}
                                value={formatCurrency(stats.totalPnL)}
                                color={stats.totalPnL >= 0 ? 'emerald' : 'pink'}
                            />
                            <CircularStatsCard
                                title="Volume"
                                percentage={85}
                                value={formatCurrency(stats.volume)}
                                color="orange"
                            />
                        </div>

                        {/* Main Chart Section */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                            <div className="lg:col-span-2 rounded-xl border border-gray-800 bg-[#0F1115]/50 p-6 backdrop-blur-sm">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-white">Cumulative Performance</h3>
                                    <div className="flex gap-2">
                                        <span className="flex items-center text-sm text-gray-400">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span>
                                            Net PnL
                                        </span>
                                    </div>
                                </div>
                                <PnLChart data={chartData} />
                            </div>

                            {/* Side Widgets */}
                            <div className="space-y-6">
                                <div className="rounded-xl border border-gray-800 bg-[#0F1115]/50 p-6 backdrop-blur-sm">
                                    <h3 className="font-semibold text-white mb-4">Risk Metrics</h3>
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-400">Largest Win</span>
                                            <span className="text-emerald-400">{formatCurrency(stats.largestWin)}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-400">Largest Loss</span>
                                            <span className="text-rose-400">{formatCurrency(stats.largestLoss)}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-400">Avg Duration</span>
                                            <span className="text-white">{(stats.averageDurationSeconds / 60).toFixed(0)} mins</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-gray-400">Sharpe Ratio</span>
                                            <span className="text-blue-400">{stats.sharpeRatio}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-1 rounded-xl border border-gray-800 bg-[#0F1115]/50 p-2">
                                        <CompositionChart data={winLossData} title="Win/Loss" />
                                    </div>
                                    <div className="col-span-1 rounded-xl border border-gray-800 bg-[#0F1115]/50 p-2">
                                        <CompositionChart data={longShortData} title="Long/Short" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Trades */}
                        <TradeHistoryTable trades={filteredTrades.slice(0, 15)} />
                    </div>
                </main>
            </div>
        </div>
    );
}
