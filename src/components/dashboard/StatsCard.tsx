import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
    title: string;
    value: string;
    trend?: string;
    trendDirection?: 'up' | 'down' | 'neutral';
    icon?: React.ElementType;
    subValue?: string;
    color?: 'purple' | 'blue' | 'emerald' | 'rose' | 'orange';
}

export function StatsCard({
    title,
    value,
    trend,
    trendDirection,
    icon: Icon = Activity,
    subValue,
    color = 'purple'
}: StatsCardProps) {

    const colorStyles = {
        purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    };

    const trendColor = trendDirection === 'up' ? 'text-emerald-400' : trendDirection === 'down' ? 'text-rose-400' : 'text-gray-400';
    const TrendIcon = trendDirection === 'up' ? ArrowUpRight : trendDirection === 'down' ? ArrowDownRight : null;

    return (
        <div className="relative overflow-hidden rounded-xl border border-gray-800 bg-[#0F1115]/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-gray-700 hover:shadow-[0_0_30px_-5px_rgba(0,0,0,0.3)] group">
            {/* Shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-start justify-between relative z-10">
                <div>
                    <p className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">{title}</p>
                    <div className="mt-2 flex items-baseline gap-2">
                        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
                        {subValue && <span className="text-sm text-gray-500 font-mono">{subValue}</span>}
                    </div>
                </div>
                <div className={cn("rounded-lg p-2.5 transition-colors duration-300", colorStyles[color], "group-hover:bg-opacity-20")}>
                    <Icon className="h-5 w-5" />
                </div>
            </div>

            {trend && (
                <div className="mt-4 flex items-center gap-2 relative z-10">
                    <span className={cn("flex items-center text-xs font-semibold bg-opacity-10 px-2 py-0.5 rounded-full border border-opacity-20", trendColor, trendDirection === 'up' ? 'bg-emerald-500 border-emerald-500' : trendDirection === 'down' ? 'bg-rose-500 border-rose-500' : 'bg-gray-500 border-gray-500')}>
                        {TrendIcon && <TrendIcon className="mr-1 h-3 w-3" />}
                        {trend}
                    </span>
                    <span className="text-xs text-gray-500">vs last 30 days</span>
                </div>
            )}
        </div>
    );
}
