import React, { useState, useEffect } from 'react';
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
    const [view, setView] = useState(initialView);
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    /* ✅ CHECK SESSION ON PAGE LOAD */
    useEffect(() => {
        if (!supabase) return;

        const checkSession = async () => {
            const { data } = await supabase.auth.getSession();
            if (data?.session) {
                navigate('/dashboard', { replace: true });
            }
        };

        checkSession();

        /* ✅ LISTEN TO AUTH STATE CHANGES */
        const { data: authListener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                if (session) {
                    navigate('/dashboard', { replace: true });
                }
            }
        );

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [supabase, navigate]);

    const handleSignUp = async (e) => {
        e.preventDefault();
        if (!supabase) return;

        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: window.location.origin + '/dashboard',
                data: { full_name: name },
            },
        });

        if (error) {
            setError(error.message);
        } else {
            setError(
                'Registration successful! Please confirm your email to continue.'
            );
            setView('login');
        }

        setLoading(false);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!supabase) return;

        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) setError(error.message);

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl mb-4 text-white">
                        <CheckCircle2 size={28} />
                    </div>
                    <h1 className="text-2xl font-bold">TaskCore</h1>
                    <p className="text-slate-500 mt-2">
                        {view === 'login'
                            ? 'Welcome back! Please enter your details.'
                            : 'Create your TaskCore account.'}
                    </p>
                </div>

                {error && (
                    <div
                        className={`mb-6 p-4 text-sm rounded-lg border ${
                            error.includes('successful')
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-600'
                        }`}
                    >
                        {error}
                    </div>
                )}

                <form
                    onSubmit={view === 'login' ? handleLogin : handleSignUp}
                    className="space-y-4"
                >
                    {view === 'signup' && (
                        <div>
                            <label className="block text-sm mb-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-slate-400" size={18} />
                                <input
                                    required
                                    placeholder='Aadi'
                                    className="w-full pl-10 pr-4 py-2.5 border rounded-lg"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm mb-1">Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="email"
                                required
                                placeholder ='aadi24@gmail.com'
                                className="w-full pl-10 pr-4 py-2.5 border rounded-lg"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
                            <input
                                type="password"
                                required
                                placeholder='........'
                                className="w-full pl-10 pr-4 py-2.5 border rounded-lg"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-2.5 rounded-lg"
                    >
                        {loading ? (
                            <Loader2 className="animate-spin mx-auto" />
                        ) : view === 'login' ? (
                            'Sign In'
                        ) : (
                            'Create Account'
                        )}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm">
                    {view === 'login' ? "Don't have an account? " : 'Already have an account? '}
                    <button
                        onClick={() => {
                            setView(view === 'login' ? 'signup' : 'login');
                            setError(null);
                        }}
                        className="text-indigo-600 font-semibold"
                    >
                        {view === 'login' ? 'Sign up' : 'Log in'}
                    </button>
                </p>
            </div>
        </div>
    );
}
