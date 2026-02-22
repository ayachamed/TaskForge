import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, User, LogOut, Plus, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { NewTicketModal } from './NewTicketModal';
import { useState } from 'react';

export function Layout() {
    const { logout, user } = useAuth();
    const { theme, setTheme } = useTheme();
    const [isNewTicketModalOpen, setIsNewTicketModalOpen] = useState(false);

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-slate-100 font-sans">
            <aside className="w-64 border-r border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col hidden md:flex shrink-0">
                <Link to="/" className="p-6 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <img src="/logo.png" alt="Task Forge Logo" className="w-8 h-8 object-contain" />
                    <span className="text-xl font-bold tracking-tight font-display">Task Forge</span>
                </Link>

                <nav className="flex-1 p-4 space-y-2">
                    <button
                        onClick={() => setIsNewTicketModalOpen(true)}
                        className="w-full flex items-center gap-2 px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg font-medium transition-colors mb-6 shadow-md"
                    >
                        <Plus size={18} />
                        Nouveau Ticket
                    </button>

                    <Link to="/" className="flex items-center gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group text-sm font-medium">
                        <LayoutDashboard size={18} className="text-slate-500 group-hover:text-sky-500" />
                        Tableau de bord
                    </Link>
                    <Link to="/calendar" className="flex items-center gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group text-sm font-medium">
                        <Calendar size={18} className="text-slate-500 group-hover:text-sky-500" />
                        Calendrier
                    </Link>
                    <Link to="/my-projects" className="flex items-center gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg transition-colors group text-sm font-medium">
                        <User size={18} className="text-slate-500 group-hover:text-sky-500" />
                        Mon Profil
                    </Link>
                </nav>

                <div className="p-4 border-t border-slate-200 dark:border-zinc-800 space-y-2">
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="w-full flex items-center gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-lg transition-colors text-sm text-slate-500"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        {theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
                    </button>
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors text-sm font-medium"
                    >
                        <LogOut size={18} />
                        Déconnexion
                    </button>
                    {user && (
                        <div className="pt-4 flex items-center gap-3 px-4">
                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold ring-1 ring-slate-200 dark:ring-zinc-700">
                                {user.name?.[0] || 'U'}
                            </div>
                            <div className="truncate">
                                <p className="text-xs font-bold truncate">{user.name}</p>
                                <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                            </div>
                        </div>
                    )}
                </div>
            </aside>

            <main className="flex-1 overflow-y-auto p-8 lg:p-12">
                <Outlet />
            </main>

            {isNewTicketModalOpen && (
                <NewTicketModal onClose={() => setIsNewTicketModalOpen(false)} />
            )}
        </div>
    );
}
