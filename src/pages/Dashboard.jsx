import { useTickets } from '../hooks/useTickets';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

const priorityLabels = {
    Critical: 'Critique',
    Major: 'Majeure',
    Minor: 'Mineure',
};

const priorityColors = {
    Critical: 'text-red-500 bg-red-500/10 border-red-500/20',
    Major: 'text-orange-500 bg-orange-500/10 border-orange-500/20',
    Minor: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
};

const statusIcons = {
    'À faire': AlertCircle,
    'En cours': Clock,
    'Terminé': CheckCircle,
};

export function Dashboard() {
    const { tickets, ticketsByStatus, loading, error } = useTickets();

    if (loading) return <div className="text-center p-10 font-medium">Chargement des tickets...</div>;
    if (error) return <div className="text-center p-10 text-red-500 font-medium">{error}</div>;

    const totalTickets = tickets.length;
    const doneTickets = ticketsByStatus.done.length;
    const progressPercent = totalTickets > 0 ? Math.round((doneTickets / totalTickets) * 100) : 0;

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 font-display">Tableau de Bord Scrum</h2>
                    <p className="text-slate-500 mt-1">Gérez vos tâches, suivez vos progrès et collaborez.</p>
                </div>
                <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                    <span className="text-sm font-medium text-slate-500">Progression du Sprint</span>
                    <div className="h-2 w-24 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-sky-500 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                    <span className="text-sm font-bold text-sky-500">{progressPercent}%</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
                {['À faire', 'En cours', 'Terminé'].map((status) => {
                    let statusKey = 'todo';
                    if (status === 'En cours') statusKey = 'inProgress';
                    if (status === 'Terminé') statusKey = 'done';

                    const columnTickets = ticketsByStatus[statusKey] || [];
                    const Icon = statusIcons[status];

                    return (
                        <div key={status} className="bg-slate-50 dark:bg-zinc-900/50 rounded-xl p-4 border border-slate-200 dark:border-zinc-800 flex flex-col h-full shadow-inner">
                            <div className="flex items-center gap-2 mb-4 px-2">
                                <Icon size={18} className="text-slate-500" />
                                <span className="text-sm font-bold uppercase tracking-wider text-slate-500 font-display">{status}</span>
                                <span className="ml-auto bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-2.5 py-0.5 rounded-full text-xs font-medium text-slate-900 dark:text-slate-100">{columnTickets.length}</span>
                            </div>

                            <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                                {columnTickets.map((ticket) => (
                                    <Link
                                        key={ticket.id}
                                        to={`/ticket/${ticket.id}`}
                                        className="block p-4 bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 hover:border-sky-500/50 hover:shadow-md transition-all duration-200 group relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent to-transparent group-hover:from-sky-500/50 group-hover:to-sky-500 transition-all duration-300" />

                                        <div className="flex justify-between items-start mb-3">
                                            <span className={clsx("px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider", priorityColors[ticket.priority])}>
                                                {priorityLabels[ticket.priority] || ticket.priority}
                                            </span>
                                        </div>

                                        <h3 className="font-semibold text-base text-slate-900 dark:text-zinc-100 group-hover:text-sky-500 transition-colors mb-2 line-clamp-2 leading-snug">
                                            {ticket.title}
                                        </h3>

                                        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100 dark:border-zinc-800">
                                            {ticket.tags.map((tag) => (
                                                <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-500 rounded-md border border-slate-200 dark:border-zinc-800 font-medium">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </Link>
                                ))}
                                {columnTickets.length === 0 && (
                                    <div className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-slate-200 dark:border-zinc-800 rounded-xl text-slate-500">
                                        <p className="text-sm font-medium italic">Aucun ticket</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
