import { useTickets } from '../hooks/useTickets';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useState } from 'react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Calendar() {
    const { tickets } = useTickets();
    const [currentDate, setCurrentDate] = useState(new Date());

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

    const getTicketsForDay = (day) => {
        const dateString = format(day, 'yyyy-MM-dd');
        return tickets.filter(t => t.dueDate === dateString);
    };

    return (
        <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] flex flex-col p-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 font-display">Calendrier des Tâches</h2>
                    <p className="text-slate-500 text-sm mt-1">Visualisez vos échéances et la répartition de vos tâches.</p>
                </div>
                <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 p-1 shadow-sm">
                    <button onClick={prevMonth} className="p-2 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                        <ChevronLeft size={20} />
                    </button>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 w-48 text-center uppercase tracking-wider">
                        {format(currentDate, 'MMMM yyyy', { locale: fr })}
                    </span>
                    <button onClick={nextMonth} className="p-2 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-md overflow-hidden flex flex-col">
                <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-800/50">
                    {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map(day => (
                        <div key={day} className="py-3 text-center font-bold text-slate-400 uppercase text-[10px] tracking-[0.2em]">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-7 flex-1 auto-rows-fr overflow-y-auto">
                    {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                        <div key={`pad-${i}`} className="border-r border-b border-zinc-100 dark:border-zinc-800/50 bg-slate-50/50 dark:bg-zinc-900/50" />
                    ))}

                    {days.map(day => {
                        const dayTickets = getTicketsForDay(day);
                        return (
                            <div
                                key={day.toString()}
                                className={clsx(
                                    "border-r border-b border-zinc-200 dark:border-zinc-800 p-2 min-h-[120px] transition-colors hover:bg-slate-50 dark:hover:bg-zinc-800/30 relative group",
                                    isToday(day) && "bg-sky-50 dark:bg-sky-900/10"
                                )}
                            >
                                <div className={clsx(
                                    "w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-all",
                                    isToday(day)
                                        ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                                        : "text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100"
                                )}>
                                    {format(day, 'd')}
                                </div>
                                <div className="space-y-1.5 mt-2">
                                    {dayTickets.map(ticket => (
                                        <div
                                            key={ticket.id}
                                            className={clsx(
                                                "px-2 py-1 rounded border text-[10px] font-bold truncate transition-all hover:scale-[1.02] cursor-pointer shadow-sm",
                                                ticket.priority === 'Critical' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                                                    ticket.priority === 'Major' ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                                                        "bg-blue-500/10 text-blue-500 border-blue-500/20"
                                            )}
                                            title={`${ticket.title} (${ticket.priority})`}
                                        >
                                            {ticket.title}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
