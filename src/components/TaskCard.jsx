import React from 'react';
import { Calendar, CheckCircle2, XCircle } from 'lucide-react';
import { getExpiryDate } from '../utils/taskUtils';

export default function TaskCard({ task, onComplete, isMissed }) {
    const isGolden = task.category === 'golden';

    return (
        <div className={`p-5 rounded-xl border transition-all hover:shadow-md ${isGolden
                ? 'border-amber-200 bg-amber-50/40'
                : 'border-slate-200 bg-white'
            } ${isMissed ? 'opacity-70 grayscale-[0.5]' : ''}`}>

            <div className="flex justify-between items-start mb-3">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isGolden
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                    {isGolden ? 'Golden Work' : 'Noise'}
                </span>
                {isMissed && (
                    <span className="text-xs font-bold text-red-500 flex items-center gap-1">
                        <XCircle size={14} /> Missed
                    </span>
                )}
            </div>

            <h3 className="font-bold text-slate-900 mb-1">{task.title}</h3>
            {task.description && <p className="text-sm text-slate-500 mb-4 line-clamp-2">{task.description}</p>}

            <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <Calendar size={14} />
                    <span>Due: {getExpiryDate(task.created_at)}</span>
                </div>

                {!isMissed && task.status !== 'completed' && (
                    <button
                        onClick={() => onComplete(task.id)}
                        className={`p-2 rounded-lg transition-colors ${isGolden
                                ? 'hover:bg-amber-200 text-amber-600'
                                : 'hover:bg-slate-100 text-slate-400 hover:text-emerald-600'
                            }`}
                        title="Mark as Completed"
                    >
                        <CheckCircle2 size={20} />
                    </button>
                )}
            </div>
        </div>
    );
}
