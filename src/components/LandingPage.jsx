import React, { useState, useEffect } from 'react';
import {
    CheckCircle2,
    Clock,
    ArrowRight,
    Zap,
    ShieldCheck,
    Menu,
    X,
    PieChart,
    Calendar,
    Layers,
    Sparkles
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

// --- Components ---

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shadow-amber-200 shadow-lg">
                            <CheckCircle2 className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-slate-900">TaskCore</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Features</a>
                        <a href="#workflow" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Workflow</a>
                        <div className="flex items-center gap-4 ml-4">
                            <button onClick={() => navigate('/login')} className="px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100 rounded-2xl transition-all">Login</button>
                            <button onClick={() => navigate('/signup')} className="px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-2xl shadow-sm hover:shadow-lg transition-all">Get Started</button>
                        </div>
                    </div>

                    <button className="md:hidden p-2 text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 animate-in fade-in slide-in-from-top-4">
                    <a href="#features" className="block px-4 py-2 text-slate-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Features</a>
                    <a href="#workflow" className="block px-4 py-2 text-slate-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Workflow</a>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <button onClick={() => navigate('/login')} className="px-4 py-3 text-center font-semibold text-slate-900 bg-slate-50 rounded-2xl">Login</button>
                        <button onClick={() => navigate('/signup')} className="px-4 py-3 text-center font-semibold text-white bg-amber-500 rounded-2xl">Sign Up</button>
                    </div>
                </div>
            )}
        </nav>
    );
};

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-100/40 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-slate-200/40 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider mb-8 animate-bounce">
                    <Sparkles size={14} />
                    New: Smart Noise Filtering
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
                    Focus on <span className="text-amber-500 italic">Golden</span> tasks, <br />
                    filter the <span className="text-slate-400">noise</span>.
                </h1>
                <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                    TaskCore uses a priority-first methodology to help you identify high-impact work
                    and automatically archive the rest. Finally, a task manager that respects your time.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={() => navigate('/signup')} className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                        Start for free <ArrowRight size={20} />
                    </button>
                    <a href="#features" className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 text-slate-900 font-bold rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2">
                        View Methodology
                    </a>
                </div>

                <div className="mt-20 relative max-w-5xl mx-auto">
                    <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl border border-slate-200/50">
                        <div className="bg-slate-50 rounded-[2rem] overflow-hidden aspect-video border border-slate-100 flex items-center justify-center relative">
                            {/* Mock Dashboard UI */}
                            <div className="w-full h-full p-8 flex flex-col gap-6">
                                <div className="flex justify-between items-center">
                                    <div className="h-8 w-32 bg-slate-200 rounded-lg animate-pulse" />
                                    <div className="flex gap-2">
                                        <div className="h-8 w-8 bg-slate-200 rounded-full animate-pulse" />
                                        <div className="h-8 w-8 bg-slate-200 rounded-full animate-pulse" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-6">
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-2 h-2 rounded-full bg-amber-400" />
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Golden Tasks</span>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-4 w-full bg-slate-50 rounded" />
                                            <div className="h-4 w-3/4 bg-slate-50 rounded" />
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-2 h-2 rounded-full bg-slate-400" />
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Noise</span>
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-4 w-full bg-slate-50 rounded" />
                                            <div className="h-4 w-1/2 bg-slate-50 rounded" />
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="w-2 h-2 rounded-full bg-green-400" />
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Completed</span>
                                        </div>
                                        <div className="h-16 flex items-center justify-center">
                                            <CheckCircle2 className="text-green-500 opacity-20" size={40} />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-inner p-4 flex flex-col gap-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="p-4 bg-slate-50 rounded-xl flex items-center justify-between border border-slate-100">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-5 h-5 rounded-md ${i === 1 ? 'border-amber-400 border-2' : 'border-slate-300 border'}`} />
                                                <div className={`h-4 ${i === 1 ? 'w-48 bg-amber-200' : 'w-64 bg-slate-200'} rounded`} />
                                            </div>
                                            <div className="h-4 w-12 bg-slate-200 rounded" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const FeatureCard = ({ icon: Icon, title, description, colorClass }) => (
    <div className="group p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div className={`w-14 h-14 ${colorClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            <Icon className="text-white w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{description}</p>
    </div>
);

const Features = () => (
    <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Why TaskCore?</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">We didn't just build another list. We built a system to protect your focus from the chaos of modern productivity.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-20">
                <FeatureCard
                    icon={Zap}
                    title="Golden vs Noise"
                    description="Tag tasks as 'Golden' for high-value impact or 'Noise' for low-priority upkeep. Our UI visually prioritizes what actually moves the needle."
                    colorClass="bg-amber-400 shadow-amber-200 shadow-lg"
                />
                <FeatureCard
                    icon={Clock}
                    title="The 4-Day Rule"
                    description="Any 'Noise' task that sits uncompleted for 4 days is automatically archived. Keep your list clean and focus-ready without the manual cleanup."
                    colorClass="bg-slate-400 shadow-slate-200 shadow-lg"
                />
                <FeatureCard
                    icon={PieChart}
                    title="Impact Analytics"
                    description="See exactly where your energy is going. Our dashboard breaks down your productivity into Golden, Noise, and Completed ratios."
                    colorClass="bg-green-500 shadow-green-200 shadow-lg"
                />
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col lg:flex-row">
                <div className="p-12 lg:w-1/2 flex flex-col justify-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-6">
                        Visual Insights
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-6 leading-snug">The Dashboard that speaks your language.</h3>
                    <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                        Stop scrolling through endless lists. TaskCore presents your data through
                        intuitive pie charts and color-coded streams that allow you to assess your
                        workday in exactly 2 seconds.
                    </p>
                    <ul className="space-y-4">
                        {[
                            "Real-time distribution analytics",
                            "Automated archiving history",
                            "Multi-day velocity tracking",
                            "Dark-mode ready dashboard"
                        ].map((item, idx) => (
                            <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                                <CheckCircle2 className="text-amber-500" size={20} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:w-1/2 bg-slate-50 p-12 flex items-center justify-center">
                    {/* Pie Chart Representation */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80">
                        <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#FBBF24" strokeWidth="3" strokeDasharray="40, 100" />
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#94A3B8" strokeWidth="3" strokeDasharray="30, 100" strokeDashoffset="-40" />
                            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#22C55E" strokeWidth="3" strokeDasharray="30, 100" strokeDashoffset="-70" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-xs font-bold text-slate-400 uppercase">Today</span>
                            <span className="text-3xl font-extrabold text-slate-900">12</span>
                            <span className="text-xs font-medium text-slate-500 italic">Tasks</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-white border-t border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
                <div className="col-span-2">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">TaskCore</span>
                    </div>
                    <p className="text-slate-500 max-w-xs leading-relaxed">
                        The task manager designed for builders, creators, and those who want to reclaim their focus from the noise.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Product</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Methodology</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Pricing</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Changelog</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Resources</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Documentation</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Community</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 mb-6">Company</h4>
                    <ul className="space-y-4 text-slate-500">
                        <li><a href="#" className="hover:text-amber-500 transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy</a></li>
                        <li><a href="#" className="hover:text-amber-500 transition-colors">Contact</a></li>
                    </ul>
                </div>
            </div>
            <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-400 text-sm">© 2024 TaskCore Inc. All rights reserved.</p>
                <div className="flex items-center gap-6">
                    <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors"><ShieldCheck size={20} /></a>
                    <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors"><Layers size={20} /></a>
                    <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors"><Calendar size={20} /></a>
                </div>
            </div>
        </div>
    </footer>
);

export default function LandingPage() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-100 selection:text-amber-900">
            <Navbar />
            <main>
                <Hero />
                <Features />
                <section className="py-24 bg-amber-500">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">Ready to clear the noise?</h2>
                        <p className="text-amber-100 text-lg mb-10 max-w-xl mx-auto">Join 10,000+ users who have automated their productivity workflow with the 4-day rule.</p>
                        <button onClick={() => navigate('/signup')} className="inline-flex px-10 py-5 bg-white text-amber-600 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
                            Get Started for Free
                        </button>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};
