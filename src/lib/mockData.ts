import { Trade, TradeSide, TradeStatus, OrderType } from '@/types';
import { subDays, addMinutes, startOfDay, format } from 'date-fns';

const SYMBOLS = ['SOL-PERP', 'BTC-PERP', 'ETH-PERP', 'JUP-PERP', 'BONK-PERP', 'WIF-PERP'];

const generateRandomTrade = (id: string, endTime: number): Trade => {
    const isWin = Math.random() > 0.45; // 55% Win Rate
    const side: TradeSide = Math.random() > 0.5 ? 'long' : 'short';
    const leverage = Math.floor(Math.random() * 5) + 1; // 1x to 5x

    // Random duration between 5 mins and 4 hours
    const durationMinutes = Math.floor(Math.random() * 240) + 5;
    const openTime = endTime - (durationMinutes * 60 * 1000);

    const entryPrice = Math.random() * 100 + 20; // Random price
    const size = Math.floor(Math.random() * 5000) + 1000; // $1000 - $6000 position
    const feeRate = 0.0006; // 0.06% Taker
    const fee = size * feeRate;

    let pnlPercentage: number;
    if (isWin) {
        pnlPercentage = (Math.random() * 15 + 1) / 100; // 1% to 16% win
    } else {
        pnlPercentage = -(Math.random() * 10 + 1) / 100; // -1% to -11% loss
    }

    const pnl = size * pnlPercentage * leverage;
    const quantity = size / entryPrice;
    const exitPrice = side === 'long'
        ? entryPrice * (1 + pnlPercentage)
        : entryPrice * (1 - pnlPercentage);

    return {
        id,
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        side,
        entryPrice,
        exitPrice,
        size,
        quantity,
        pnl,
        pnlPercentage: pnlPercentage * 100 * leverage, // Display as generic percentage
        fee,
        openTime,
        closeTime: endTime,
        status: 'closed',
        orderType: Math.random() > 0.7 ? 'limit' : 'market',
        leverage,
    };
};

export const generateMockTrades = (count: number = 100): Trade[] => {
    const trades: Trade[] = [];
    const now = Date.now();

    for (let i = 0; i < count; i++) {
        // Spread trades over last 30 days
        const timeOffset = Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000);
        const endTime = now - timeOffset;
        trades.push(generateRandomTrade(`trade-${i}`, endTime));
    }

    return trades.sort((a, b) => b.closeTime! - a.closeTime!);
};

// Calculate cumulative PnL for charts
export const calculateCumulativePnL = (trades: Trade[]) => {
    let cumulative = 0;
    // Sort by close time ascending for chart
    const validTrades = trades.filter(t => t.status === 'closed').sort((a, b) => a.closeTime! - b.closeTime!);

    return validTrades.map(trade => {
        cumulative += trade.pnl || 0;
        return {
            date: format(new Date(trade.closeTime!), 'MMM dd HH:mm'),
            timestamp: trade.closeTime,
            rawDate: new Date(trade.closeTime!),
            cumulativePnL: cumulative,
            dailyPnL: trade.pnl
        };
    });
};
