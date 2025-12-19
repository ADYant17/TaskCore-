import React from 'react';
import { Star, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function StatsCards({ stats }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card
                label="Golden Works"
                value={stats.golden}
                icon={<Star className="text-amber-500" size={20} />}
                color="border-amber-100 bg-amber-50/30 text-amber-700"
            />
            <Card
                label="Noises"
                value={stats.noise}
                icon={<Zap className="text-slate-500" size={20} />}
                color="border-slate-100 bg-slate-50 text-slate-700"
            />
            <Card
                label="Missed"
                value={stats.missed}
                icon={<AlertCircle className="text-red-500" size={20} />}
                color="border-red-100 bg-red-50/30 text-red-700"
            />
            <Card
                label="Completed"
                value={stats.completed}
                icon={<CheckCircle2 className="text-emerald-500" size={20} />}
                color="border-emerald-100 bg-emerald-50/30 text-emerald-700"
            />
        </div>
    );
}

function Card({ label, value, icon, color }) {
    return (
        <div className={`p-4 rounded-xl border ${color} shadow-sm flex items-center justify-between`}>
            <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm">
                {icon}
            </div>
        </div>
    );
}
