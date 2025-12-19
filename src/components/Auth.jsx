import React, { useState } from 'react';
import {
    LogIn,
    UserPlus,
    User,
    Mail,
    Lock,
    CheckCircle2,
    Loader2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Auth({ supabase, initialView = 'login' }) {
    const [view, setView] = useState(initialView); // 'login' or 'signup'
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!supabase) return;
        setLoading(true);
        setError(null);
        try {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name,
                    },
                },
            });
            if (error) {
                setError(error.message);
            } else {
                setError("To Register successfully please click on confirmation link on your entered email.");
                setView('login');
            }
        } catch (err) {
            setError("An unexpected error occurred during sign up.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!supabase) return;
        setLoading(true);
        setError(null);
        try {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                setError(error.message);
            } else {
                // Successful login is handled by the auth state change listener in App.jsx
                // But for good measure, we can redirect or let the listener handle it.
                // The listener in App.jsx will update the user state.
            }
        } catch (err) {
            setError("An unexpected error occurred during login.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl mb-4 text-white shadow-lg shadow-indigo-200">
                        <CheckCircle2 size={28} />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">TaskCore</h1>
                    <p className="text-slate-500 mt-2">
                        {view === 'login' ? "Welcome back! Please enter your details." : "Create your TaskCore account to get started."}
                    </p>
                </div>

                {error && (
                    <div className={`mb-6 p-4 text-sm rounded-lg border ${error.includes('successful') ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-red-50 border-red-100 text-red-600'}`}>
                        {error}
                    </div>
                )}

                <form onSubmit={view === 'login' ? handleLogin : handleSignUp} className="space-y-4">
                    {view === 'signup' && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="email"
                                required
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="password"
                                required
                                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <button
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : (view === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />)}
                        {view === 'login' ? "Sign In" : "Create Account"}
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-slate-500">
                    {view === 'login' ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => { setView(view === 'login' ? 'signup' : 'login'); setError(null); }}
                        className="text-indigo-600 font-semibold hover:underline"
                    >
                        {view === 'login' ? "Sign up" : "Log in"}
                    </button>
                </p>
            </div>
        </div>
    );
}
