"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

interface PnLChartProps {
    data: Array<{
        date: string;
        timestamp?: number;
        rawDate: Date;
        cumulativePnL: number;
        dailyPnL?: number;
    }>;
}

export function PnLChart({ data }: PnLChartProps) {
    // Transform data for the chart
    const chartData = data.map(item => ({
        date: item.timestamp || item.rawDate.getTime(),
        pnl: item.cumulativePnL
    }));

    const formatXAxis = (timestamp: number) => {
        return format(new Date(timestamp), 'MMM d');
    };

    const formatTooltip = (value: number | undefined) => {
        if (value === undefined) return '';
        return `$${value.toFixed(2)}`;
    };

    return (
        <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                    {/* Wavy Gradient - Pink to Purple to Indigo */}
                    <linearGradient id="wavyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ec4899" stopOpacity={0.8} />
                        <stop offset="50%" stopColor="#a855f7" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0.1} />
                    </linearGradient>

                    {/* Glow filter for the line */}
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <XAxis
                    dataKey="date"
                    tickFormatter={formatXAxis}
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    tickLine={false}
                    axisLine={false}
                />

                <YAxis
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                />

                <Tooltip
                    contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        borderRadius: '8px',
                        backdropFilter: 'blur(10px)',
                    }}
                    labelStyle={{ color: '#a855f7' }}
                    itemStyle={{ color: '#ec4899' }}
                    formatter={formatTooltip}
                    labelFormatter={(label) => format(new Date(label as number), 'MMM d, yyyy')}
                />

                {/* Wavy Area with smooth curve */}
                <Area
                    type="monotone"
                    dataKey="pnl"
                    stroke="#ec4899"
                    strokeWidth={3}
                    fill="url(#wavyGradient)"
                    filter="url(#glow)"
                    animationDuration={1500}
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}
