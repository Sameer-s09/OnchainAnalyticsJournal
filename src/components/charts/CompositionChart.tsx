"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface CompositionChartProps {
    data: { name: string; value: number; color: string }[];
    title: string;
}

export function CompositionChart({ data, title }: CompositionChartProps) {
    return (
        <div className="h-[250px] w-full">
            <h4 className="text-sm font-medium text-gray-400 mb-2 text-center">{title}</h4>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0F1115', borderColor: '#1f2937', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Legend iconType="circle" />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
