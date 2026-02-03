import { Trade, PortfolioStats } from '@/types';
import { differenceInSeconds } from 'date-fns';

export const calculatePortfolioStats = (trades: Trade[]): PortfolioStats => {
    const closedTrades = trades.filter(t => t.status === 'closed');

    const totalPnL = closedTrades.reduce((acc, t) => acc + (t.pnl || 0), 0);
    const totalFees = closedTrades.reduce((acc, t) => acc + t.fee, 0);
    const totalVolume = closedTrades.reduce((acc, t) => acc + (t.entryPrice * t.quantity), 0); // Approx volume

    const wins = closedTrades.filter(t => (t.pnl || 0) > 0);
    const losses = closedTrades.filter(t => (t.pnl || 0) <= 0);

    const winRate = closedTrades.length > 0 ? (wins.length / closedTrades.length) * 100 : 0;

    const averageWin = wins.length > 0
        ? wins.reduce((acc, t) => acc + (t.pnl || 0), 0) / wins.length
        : 0;

    const averageLoss = losses.length > 0
        ? losses.reduce((acc, t) => acc + (t.pnl || 0), 0) / losses.length
        : 0;

    const profitFactor = Math.abs(averageLoss) > 0
        ? (wins.reduce((acc, t) => acc + (t.pnl || 0), 0) / Math.abs(losses.reduce((acc, t) => acc + (t.pnl || 0), 0)))
        : 0;

    const largestWin = Math.max(...wins.map(t => t.pnl || 0), 0);
    const largestLoss = Math.min(...losses.map(t => t.pnl || 0), 0);

    // Directional analysis
    const longs = closedTrades.filter(t => t.side === 'long');
    const shorts = closedTrades.filter(t => t.side === 'short');

    const longsWon = longs.filter(t => (t.pnl || 0) > 0).length;
    const longsLost = longs.length - longsWon;

    const shortsWon = shorts.filter(t => (t.pnl || 0) > 0).length;
    const shortsLost = shorts.length - shortsWon;

    // Duration
    const totalDuration = closedTrades.reduce((acc, t) => {
        return acc + differenceInSeconds(new Date(t.closeTime!), new Date(t.openTime));
    }, 0);
    const averageDurationSeconds = closedTrades.length > 0 ? totalDuration / closedTrades.length : 0;

    return {
        totalPnL,
        winRate,
        totalTrades: closedTrades.length,
        averageWin,
        averageLoss,
        profitFactor,
        largestWin,
        largestLoss,
        sharpeRatio: 1.5, // Placeholder for complex calc
        currentBalance: 10000 + totalPnL, // Assume 10k start
        initialBalance: 10000,
        volume: totalVolume,
        feesPaid: totalFees,
        longsWon,
        longsLost,
        shortsWon,
        shortsLost,
        averageDurationSeconds
    };
};
