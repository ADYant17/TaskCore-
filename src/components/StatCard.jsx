import React from 'react';

export default function StatCard({ label, value, color }) {
  const colors = {
    indigo: 'border-indigo-100 bg-white text-indigo-600',
    emerald: 'border-emerald-100 bg-white text-emerald-600',
    amber: 'border-amber-100 bg-white text-amber-600',
  };
  return (
    <div className={`p-6 rounded-xl border-2 ${colors[color]} shadow-sm flex flex-col gap-1`}>
      <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{label}</span>
      <span className="text-3xl font-bold tracking-tight text-slate-900">{value}</span>
    </div>
  );
}
