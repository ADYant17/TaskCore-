import React from 'react';
import TaskCard from './TaskCard';

export default function TaskList({ title, tasks, onComplete }) {
    if (tasks.length === 0) return null;

    return (
        <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                {title}
                <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                    {tasks.length}
                </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onComplete={onComplete}
                        isMissed={title.includes('Missed')}
                    />
                ))}
            </div>
        </div>
    );
}
