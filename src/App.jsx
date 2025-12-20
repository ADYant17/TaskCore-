import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import Auth from './components/Auth';
import ProtectedRoute from './components/ProtectedRoute';

// --- Supabase Configuration ---
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function App() {
  const [supabase, setSupabase] = useState(null);
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Initialize Supabase (Script Injection)
  useEffect(() => {
    if (window.supabase) {
      if (!supabase) {
        initClient();
      }
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.async = true;
    script.onload = initClient;
    document.head.appendChild(script);

    function initClient() {
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          flowType: 'pkce',
          detectSessionInUrl: true,
          persistSession: true,
          autoRefreshToken: true,
        },
      });
      setSupabase(client);
    }
  }, []);

  // 2. Handle Auth State & Routing
  useEffect(() => {
    if (!supabase) return;

    // Get initial session
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        handleSession(session);
      } catch (error) {
        console.error('Session check failed:', error);
      } finally {
        setIsInitializing(false);
      }
    };

    checkSession();

    // Listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        handleSession(session);

        if (event === 'SIGNED_IN' || event === 'password_recovery') {
          // Redirect to dashboard if on public routes
          if (location.pathname === '/login' || location.pathname === '/' || location.pathname === '/signup') {
            navigate('/dashboard');
          }
        }

        if (event === 'SIGNED_OUT') {
          navigate('/login');
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]); // Run once when supabase is ready

  const handleSession = (session) => {
    setUser(session?.user ?? null);
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-indigo-600 mb-2" size={32} />
        <p className="text-slate-500 font-medium animate-pulse">Loading TaskCore...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={user ? <Dashboard user={user} onSignOut={handleSignOut} supabase={supabase} /> : <LandingPage />} />
      <Route path="/login" element={user ? <Dashboard user={user} onSignOut={handleSignOut} supabase={supabase} /> : <Auth supabase={supabase} />} />
      <Route path="/signup" element={user ? <Dashboard user={user} onSignOut={handleSignOut} supabase={supabase} /> : <Auth supabase={supabase} initialView="signup" />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute user={user}>
            <Dashboard user={user} onSignOut={handleSignOut} supabase={supabase} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
