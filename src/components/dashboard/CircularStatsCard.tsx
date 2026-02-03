"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

interface CircularStatsCardProps {
    title: string;
    percentage: number; // 0-100
    value?: string; // Optional display value
    color?: 'cyan' | 'purple' | 'pink' | 'emerald' | 'orange';
}

export function CircularStatsCard({
    title,
    percentage,
    value,
    color = 'purple'
}: CircularStatsCardProps) {

    const colorMap = {
        cyan: { stroke: '#06b6d4', glow: 'rgba(6, 182, 212, 0.4)' },
        purple: { stroke: '#a855f7', glow: 'rgba(168, 85, 247, 0.4)' },
        pink: { stroke: '#ec4899', glow: 'rgba(236, 72, 153, 0.4)' },
        emerald: { stroke: '#10b981', glow: 'rgba(16, 185, 129, 0.4)' },
        orange: { stroke: '#f97316', glow: 'rgba(249, 115, 22, 0.4)' },
    };

    const colors = colorMap[color];

    // Data for donut chart
    const data = [
        { name: 'value', value: percentage },
        { name: 'empty', value: 100 - percentage },
    ];

    return (
        <div className="glass-panel-glow rounded-xl p-6 flex flex-col items-center justify-center space-y-4 hover:scale-105 transition-transform duration-300">
            {/* Circular Progress */}
            <div className="relative w-32 h-32">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <defs>
                            <filter id={`glow-${color}`}>
                                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={60}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            strokeWidth={0}
                        >
                            <Cell
                                fill={colors.stroke}
                                filter={`url(#glow-${color})`}
                            />
                            <Cell fill="rgba(30, 41, 59, 0.3)" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-black text-white" style={{ textShadow: `0 0 20px ${colors.glow}` }}>
                        {Math.round(percentage)}%
                    </span>
                </div>
            </div>

            {/* Label */}
            <div className="text-center space-y-1">
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                    {title}
                </h3>
                {value && (
                    <p className="text-lg font-bold text-white">
                        {value}
                    </p>
                )}
            </div>
        </div>
    );
}
