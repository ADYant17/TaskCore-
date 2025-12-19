import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
    LayoutDashboard,
    Flag,
    Inbox,
    CheckCircle,
    AlertTriangle,
    Plus,
    Calendar as CalendarIcon,
    Trash2,
    X,
    Zap,
    Sun,
    Moon,
    LogOut,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

/** * BUSINESS LOGIC CONSTANTS */
const EXPIRATION_MS = 4 * 24 * 60 * 60 * 1000;
const CATEGORIES = { GOLDEN: 'priority', NOISE: 'usual', ALL: 'all' };
const STATUS = { ACTIVE: 'active', COMPLETED: 'completed', MISSED: 'missed' };

const getProcessedStatus = (task) => {
    if (task.status === STATUS.COMPLETED) return STATUS.COMPLETED;
    const now = new Date().getTime();
    const created = new Date(task.createdAt).getTime();
    if (now - created > EXPIRATION_MS) return STATUS.MISSED;
    return STATUS.ACTIVE;
};

// --- COMPONENTS ---

const CalendarPopover = ({ isDarkMode, onClose }) => {
    const [viewDate, setViewDate] = useState(new Date());
    const today = new Date();
    const popoverRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (popoverRef.current && !popoverRef.current.contains(event.target)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const handlePrevMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1));
    const handleNextMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1));

    const monthName = viewDate.toLocaleString('default', { month: 'long' });
    const year = viewDate.getFullYear();

    const days = [];
    const totalDays = daysInMonth(year, viewDate.getMonth());
    const startOffset = firstDayOfMonth(year, viewDate.getMonth());

    for (let i = 0; i < startOffset; i++) {
        days.push(<div key={`empty-${i}`} className="h-8 w-8" />);
    }

    for (let d = 1; d <= totalDays; d++) {
        const isToday = today.getDate() === d && today.getMonth() === viewDate.getMonth() && today.getFullYear() === year;
        days.push(
            <div
                key={d}
                className={`h-8 w-8 flex items-center justify-center rounded-lg text-xs font-bold cursor-default transition-colors ${isToday
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                    }`}
            >
                {d}
            </div>
        );
    }

    return (
        <div
            ref={popoverRef}
            className={`absolute right-0 mt-2 w-72 rounded-xl border p-4 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
        >
            <div className="flex justify-between items-center mb-4">
                <h3 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {monthName} {year}
                </h3>
                <div className="flex space-x-1">
                    <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors text-slate-500">
                        <ChevronLeft size={16} />
                    </button>
                    <button onClick={handleNextMonth} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors text-slate-500">
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div key={day} className="text-[10px] font-black text-slate-400 uppercase">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {days}
            </div>
        </div>
    );
};

const MetricCard = ({ label, value, icon: Icon, colorClass, isDarkMode }) => (
    <div className={`p-5 rounded-xl border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
        <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-tight">{label}</span>
            <Icon className={`w-4 h-4 ${colorClass}`} />
        </div>
        <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{value}</div>
    </div>
);

const TaskItem = ({ task, onComplete, onDelete, isDarkMode }) => {
    const currentStatus = getProcessedStatus(task);
    const isPriority = task.category === CATEGORIES.GOLDEN;
    const isMissed = currentStatus === STATUS.MISSED;
    const isCompleted = currentStatus === STATUS.COMPLETED;

    const getContainerStyles = () => {
        if (isDarkMode) {
            if (isMissed) return 'bg-rose-950/20 border-rose-900/30 hover:border-rose-500/40';
            if (isPriority) return 'bg-slate-900 border-slate-800 hover:border-blue-500/30 hover:bg-slate-800/50';
            return 'bg-slate-900 border-slate-800 hover:border-slate-700';
        }
        if (isMissed) return 'bg-rose-50 border-rose-100 opacity-80';
        return 'bg-white border-slate-200 hover:border-blue-200 shadow-sm';
    };

    const getAccentColor = () => {
        if (isMissed) return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]';
        if (isPriority) return 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]';
        return 'bg-slate-300 dark:bg-slate-700';
    };

    return (
        <div className={`group flex items-center p-4 mb-2 rounded-lg border transition-all ${getContainerStyles()}`}>
            <div className={`w-1 h-10 rounded-full mr-4 ${getAccentColor()}`} />
            <div className="flex-grow min-w-0 mr-4">
                <div className="flex items-center space-x-2 mb-0.5">
                    <h3 className={`font-semibold truncate ${isCompleted ? 'line-through text-slate-400' : (isDarkMode ? 'text-white' : 'text-slate-800')
                        }`}>
                        {task.title}
                    </h3>
                    {isPriority && !isMissed && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 uppercase tracking-tighter">High Priority</span>
                    )}
                    {isMissed && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 uppercase tracking-tighter">Missed Deadline</span>
                    )}
                </div>
                <p className={`text-sm truncate ${isMissed ? 'text-rose-400/60 dark:text-rose-300/40' : 'text-slate-500'}`}>
                    {task.description || "No additional details provided."}
                </p>
            </div>
            <div className="flex items-center space-x-6 shrink-0">
                <div className="hidden sm:flex items-center text-xs font-medium text-slate-400">
                    <CalendarIcon size={14} className="mr-1.5" />
                    {new Date(task.createdAt).toLocaleDateString()}
                </div>
                <div className={`flex items-center space-x-1 border-l pl-4 ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
                    {!isCompleted && !isMissed && (
                        <button
                            onClick={() => onComplete(task.id)}
                            className="p-2 text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
                            title="Mark Complete"
                        >
                            <CheckCircle size={18} />
                        </button>
                    )}
                    <button
                        onClick={() => onDelete(task.id)}
                        className={`p-2 transition-colors ${isDarkMode ? 'text-slate-600 hover:text-rose-500' : 'text-slate-300 hover:text-rose-600'}`}
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const AnalyticsPanel = ({ tasks, isDarkMode }) => {
    const chartData = useMemo(() => {
        const data = { priority: 0, usual: 0, missed: 0 };
        tasks.forEach(task => {
            const status = getProcessedStatus(task);
            if (status === STATUS.MISSED) data.missed++;
            else if (task.category === CATEGORIES.GOLDEN) data.priority++;
            else data.usual++;
        });

        return {
            labels: ['Priority', 'Usual', 'Missed'],
            datasets: [{
                data: [data.priority, data.usual, data.missed],
                backgroundColor: ['#2563eb', '#64748b', '#e11d48'],
                borderColor: isDarkMode ? '#0f172a' : '#fff',
                borderWidth: 2
            }]
        };
    }, [tasks, isDarkMode]);

    return (
        <div className={`p-6 rounded-xl border transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">Task Distribution</h2>
            <div className="w-32 h-32 mx-auto relative mb-6">
                <Pie
                    data={chartData}
                    options={{
                        plugins: { legend: { display: false } },
                        maintainAspectRatio: true,
                        cutout: '70%'
                    }}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{tasks.length}</span>
                </div>
            </div>
            <div className="space-y-3">
                {chartData.labels.map((label, i) => (
                    <div key={label} className="flex items-center justify-between">
                        <div className="flex items-center text-xs font-medium text-slate-500">
                            <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: chartData.datasets[0].backgroundColor[i] }} />
                            {label}
                        </div>
                        <span className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {chartData.datasets[0].data[i]}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CreateTaskModal = ({ onAdd, isOpen, onClose, isDarkMode }) => {
    const [formData, setFormData] = useState({ title: '', description: '', category: CATEGORIES.GOLDEN });
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <div className={`w-full max-w-md rounded-xl shadow-2xl overflow-hidden ${isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white'
                }`}>
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <h2 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Add New Task</h2>
                    <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400">
                        <X size={18} />
                    </button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); onAdd(formData); onClose(); setFormData({ title: '', description: '', category: CATEGORIES.GOLDEN }); }} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Title</label>
                        <input required className={`w-full px-4 py-2.5 rounded-lg border outline-none text-sm transition-all ${isDarkMode ? 'bg-slate-950 border-slate-700 text-white focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                            }`} placeholder="e.g. Q4 Financial Review" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description</label>
                        <textarea rows="2" className={`w-full px-4 py-2.5 rounded-lg border outline-none text-sm transition-all resize-none ${isDarkMode ? 'bg-slate-950 border-slate-700 text-white focus:border-blue-500' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500'
                            }`} placeholder="Optional details..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <div className="flex space-x-3">
                        {[CATEGORIES.GOLDEN, CATEGORIES.NOISE].map(cat => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setFormData({ ...formData, category: cat })}
                                className={`flex-1 py-2 rounded-lg border font-bold text-xs uppercase transition-all ${formData.category === cat
                                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20'
                                    : (isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-slate-300')
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-sm shadow-lg shadow-blue-500/20 transition-all">
                        Create Task
                    </button>
                </form>
            </div>
        </div>
    );
};

export default function Dashboard({ user, onSignOut, supabase }) {
    const [tasks, setTasks] = useState([]);

    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState(STATUS.ACTIVE);

    // Use user prop for name, fallback to App defaults or Prop data
    const userName = user?.user_metadata?.full_name || user?.email || "Alex Johnson";

    // NEW: State to store the formatted date/day string
    const [currentDateString, setCurrentDateString] = useState('');

    const toggleTheme = () => setIsDarkMode(!isDarkMode);

    // EFFECT: Update the live date string
    useEffect(() => {
        const updateDate = () => {
            const now = new Date();
            const options = { weekday: 'long', month: 'long', day: 'numeric' };
            setCurrentDateString(now.toLocaleDateString('en-US', options));
        };

        updateDate(); // Initial set

        // Check every minute to see if date needs to change (or at least stay fresh)
        const interval = setInterval(updateDate, 60000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (user && supabase) {
            const fetchTasks = async () => {
                const { data, error } = await supabase
                    .from('tasks')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false });

                if (error) {
                    console.error('Error fetching tasks:', error);
                } else {
                    setTasks(data.map(t => ({
                        ...t,
                        createdAt: t.created_at // Map snake_case to camelCase for UI
                    })));
                }
            };
            fetchTasks();
        }
    }, [user, supabase]);

    const addTask = async (formData) => {
        if (!supabase) return;
        const newTask = {
            title: formData.title,
            description: formData.description,
            category: formData.category,
            status: STATUS.ACTIVE,
            user_id: user.id
        };

        const { data, error } = await supabase
            .from('tasks')
            .insert([newTask])
            .select();

        if (error) {
            console.error('Error adding task:', error);
        } else if (data) {
            setTasks([{ ...data[0], createdAt: data[0].created_at }, ...tasks]);
        }
    };

    const completeTask = async (id) => {
        if (!supabase) return;
        const { error } = await supabase
            .from('tasks')
            .update({ status: STATUS.COMPLETED })
            .eq('id', id);

        if (error) {
            console.error('Error completing task:', error);
        } else {
            setTasks(tasks.map(t => t.id === id ? { ...t, status: STATUS.COMPLETED } : t));
        }
    };

    const deleteTask = async (id) => {
        if (!supabase) return;
        const { error } = await supabase
            .from('tasks')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting task:', error);
        } else {
            setTasks(tasks.filter(t => t.id !== id));
        }
    };

    const filteredTasks = useMemo(() => {
        return tasks.filter(task => getProcessedStatus(task) === statusFilter);
    }, [tasks, statusFilter]);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => getProcessedStatus(t) === STATUS.COMPLETED).length;
        const efficiency = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { total, completed, efficiency };
    }, [tasks]);

    return (
        <div className={`min-h-screen transition-colors duration-300 font-sans ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
            <nav className={`border-b transition-colors px-6 py-4 flex justify-between items-center ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <LayoutDashboard className="text-white w-5 h-5" />
                    </div>
                    <span className="text-lg font-bold tracking-tight">TaskCore</span>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="hidden md:flex items-center space-x-2 mr-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-200 border-slate-300 text-slate-600'}`}>
                            {userName.split(' ').map(n => n?.[0]).join('') || 'U'}
                        </div>
                        <span className="text-sm font-semibold">{userName}</span>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-slate-800 text-slate-400 hover:text-amber-400' : 'hover:bg-slate-100 text-slate-500'}`}
                        title="Toggle Theme"
                    >
                        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                            className={`p-2 rounded-lg transition-colors ${isCalendarOpen ? 'bg-blue-600 text-white' : isDarkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
                            title="Calendar"
                        >
                            <CalendarIcon size={18} />
                        </button>
                        {isCalendarOpen && (
                            <CalendarPopover isDarkMode={isDarkMode} onClose={() => setIsCalendarOpen(false)} />
                        )}
                    </div>

                    <button
                        onClick={onSignOut}
                        className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-rose-900/20 text-slate-400 hover:text-rose-50' : 'hover:bg-rose-50 text-slate-500 hover:text-rose-600'}`}
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-6 lg:p-10">
                <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome back, {userName.split(' ')[0]}</h1>
                        <p className="text-slate-500 text-sm font-medium flex items-center">
                            <CalendarIcon size={14} className="mr-2" />
                            {currentDateString}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-sm shadow-xl shadow-blue-500/20 transition-all flex items-center space-x-2"
                    >
                        <Plus size={18} />
                        <span>Add Task</span>
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                            <MetricCard label="Total Tasks" value={stats.total} icon={Inbox} colorClass="text-blue-500" isDarkMode={isDarkMode} />
                            <MetricCard label="Priority" value={tasks.filter(t => t.category === CATEGORIES.GOLDEN).length} icon={Flag} colorClass="text-rose-500" isDarkMode={isDarkMode} />
                            <MetricCard label="Completed" value={stats.completed} icon={CheckCircle} colorClass="text-emerald-500" isDarkMode={isDarkMode} />
                            <MetricCard label="Efficiency" value={`${stats.efficiency}%`} icon={Zap} colorClass="text-amber-500" isDarkMode={isDarkMode} />
                        </div>

                        <div className={`flex items-center space-x-1 p-1 rounded-lg w-max mb-6 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-200/50'}`}>
                            {Object.values(STATUS).map(s => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`px-5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${statusFilter === s
                                        ? (isDarkMode ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'bg-white text-blue-700 shadow-sm')
                                        : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-2">
                            {filteredTasks.map(task => (
                                <TaskItem key={task.id} task={task} onComplete={completeTask} onDelete={deleteTask} isDarkMode={isDarkMode} />
                            ))}
                            {filteredTasks.length === 0 && (
                                <div className={`py-20 text-center rounded-xl border-2 border-dashed transition-colors ${isDarkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white'
                                    }`}>
                                    <Inbox size={40} className="mx-auto text-slate-300 mb-4" strokeWidth={1} />
                                    <p className="text-slate-400 font-bold text-sm">All tasks processed for this category.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <aside className="lg:col-span-4 space-y-6">
                        <AnalyticsPanel tasks={tasks} isDarkMode={isDarkMode} />
                        <div className={`p-6 rounded-xl border transition-all ${isDarkMode ? 'bg-rose-950/20 border-rose-900/30' : 'bg-white border-slate-200 shadow-sm'
                            }`}>
                            <div className="flex items-center space-x-2 mb-4">
                                <AlertTriangle size={16} className="text-rose-500" />
                                <h3 className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-rose-400' : 'text-slate-500'}`}>Business Rule</h3>
                            </div>
                            <p className={`text-sm font-medium leading-relaxed ${isDarkMode ? 'text-rose-200/60' : 'text-slate-600'}`}>
                                To maintain productivity, all tasks must be completed within <span className={`${isDarkMode ? 'text-rose-400' : 'text-blue-600'} font-bold underline decoration-2 underline-offset-4`}>96 hours</span>. Failure to do so results in an automatic <span className="font-bold text-rose-500 uppercase italic">Missed</span> status.
                            </p>
                        </div>
                    </aside>
                </div>
            </main>

            <CreateTaskModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} onAdd={addTask} isDarkMode={isDarkMode} />
        </div>
    );
}
