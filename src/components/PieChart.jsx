import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PieChart({ stats }) {
    const data = {
        labels: ['Golden Works', 'Noises', 'Missed'],
        datasets: [
            {
                data: [stats.golden, stats.noise, stats.missed],
                backgroundColor: [
                    'rgba(245, 158, 11, 0.8)', // Amber (Golden)
                    'rgba(148, 163, 184, 0.8)', // Slate (Noise)
                    'rgba(239, 68, 68, 0.8)',   // Red (Missed)
                ],
                borderColor: [
                    'rgba(245, 158, 11, 1)',
                    'rgba(148, 163, 184, 1)',
                    'rgba(239, 68, 68, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Task Distribution</h3>
            <div className="w-full max-w-[250px]">
                <Pie data={data} />
            </div>
        </div>
    );
}
