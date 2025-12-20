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

/**
 * TaskCore Auth & Dashboard
 */
export default function App() {
  const [supabase, setSupabase] = useState(null);
  const [libLoaded, setLibLoaded] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Load Supabase via Script Injection
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.async = true;
    script.onload = () => {
      if (window.supabase) {
        const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        setSupabase(client);
        setLibLoaded(true);
      }
    };
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  // Check for active session once library is loaded
  useEffect(() => {
    if (!supabase) return;

    const checkUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          setUser(session.user);
          if (location.pathname === '/login' || location.pathname === '/') {
            navigate('/dashboard');
          }
        }
      } catch (err) {
        console.error("Auth initialization error:", err);
      }
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setUser(session.user);
        // Only redirect if we are on auth pages or root, otherwise let router handle it
        if (location.pathname === '/login' || location.pathname === '/') {
          navigate('/dashboard');
        }
      } else {
        setUser(null);
        if (location.pathname === '/dashboard') {
          navigate('/login');
        }
      }
    });

    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, [supabase]); // Removed navigate/location from dependency to avoid loop, though checking if needed

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    navigate('/login');
  };

  if (!libLoaded) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-indigo-600 mb-2" size={32} />
        <p className="text-slate-500 font-medium animate-pulse">Initializing TaskCore Auth...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Auth supabase={supabase} />} />
      <Route path="/signup" element={<Auth supabase={supabase} initialView="signup" />} />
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
