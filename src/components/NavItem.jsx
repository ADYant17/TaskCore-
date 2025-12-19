import React from 'react';

export default function NavItem({ icon, label, active = false }) {
    return (
        <button className={`flex items-center gap-3 px-4 py-2.5 w-full rounded-lg transition-all font-medium text-sm ${active
                ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}>
            {icon}
            {label}
        </button>
    );
}
