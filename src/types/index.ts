export type TradeSide = 'long' | 'short';
export type TradeStatus = 'open' | 'closed';
export type OrderType = 'market' | 'limit' | 'stop_market' | 'stop_limit';

export interface Trade {
    id: string;
    symbol: string;
    side: TradeSide;
    entryPrice: number;
    exitPrice?: number;
    size: number; // in SOL or USD? Let's assume USD notional for simplicity or base currency quantity. Let's do USD Position Size.
    quantity: number; // Token amount
    pnl?: number; // Realized PnL
    pnlPercentage?: number;
    fee: number;
    openTime: number; // Timestamp
    closeTime?: number; // Timestamp
    status: TradeStatus;
    orderType: OrderType;
    notes?: string;
    leverage: number;
}

export interface PortfolioStats {
    totalPnL: number;
    winRate: number;
    totalTrades: number;
    averageWin: number;
    averageLoss: number;
    profitFactor: number;
    largestWin: number;
    largestLoss: number;
    sharpeRatio: number;
    currentBalance: number;
    initialBalance: number;
    volume: number;
    feesPaid: number;
    longsWon: number;
    longsLost: number;
    shortsWon: number;
    shortsLost: number;
    averageDurationSeconds: number;
}

export interface DailyPerformance {
    date: string; // YYYY-MM-DD
    pnl: number;
    trades: number;
    cumulativePnL: number;
}
