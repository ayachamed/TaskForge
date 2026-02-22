import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTickets } from '../hooks/useTickets';
import { ArrowLeft, Calendar, Tag, User } from 'lucide-react';
import clsx from 'clsx';
import { EditTicketModal } from '../components/EditTicketModal';

const priorityLabels = {
    Critical: 'Critique',
    Major: 'Majeure',
    Minor: 'Mineure',
};

const statusLabels = {
    'Backlog': 'À faire',
    'To Do': 'À faire',
    'In Progress': 'En cours',
    'Done': 'Terminé',
};

export function TicketDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getTicketById, loading, deleteTicket } = useTickets();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const ticket = getTicketById(id || '');

    const handleDelete = async () => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce ticket ?')) {
            try {
                if (id) {
                    await deleteTicket(id);
                    navigate('/');
                }
            } catch (error) {
                console.error("Échec de la suppression", error);
                alert("Échec de la suppression du ticket");
            }
        }
    };

    if (loading) return <div className="p-10 text-center font-medium">Chargement des détails...</div>;
    if (!ticket) return <div className="p-10 text-center text-red-500 font-medium">Ticket non trouvé</div>;

    return (
        <div className="max-w-4xl mx-auto py-6 px-4">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 mb-8 transition-colors group"
            >
                <div className="p-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 group-hover:border-sky-500/50 transition-all">
                    <ArrowLeft size={16} />
                </div>
                <span className="text-sm font-medium">Retour au tableau de bord</span>
            </button>

            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-8">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={clsx("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border", {
                                'bg-red-500/10 text-red-500 border-red-500/20': ticket.priority === 'Critical',
                                'bg-orange-500/10 text-orange-500 border-orange-500/20': ticket.priority === 'Major',
                                'bg-blue-500/10 text-blue-500 border-blue-500/20': ticket.priority === 'Minor',
                            })}>
                                {priorityLabels[ticket.priority] || ticket.priority}
                            </span>
                            <span className={clsx("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border", {
                                'bg-slate-100 dark:bg-zinc-800 text-slate-500 border-slate-200 dark:border-zinc-700': ticket.status === 'Backlog' || ticket.status === 'To Do',
                                'bg-yellow-500/10 text-yellow-600 border-yellow-500/20': ticket.status === 'In Progress',
                                'bg-green-500/10 text-green-600 border-green-500/20': ticket.status === 'Done',
                            })}>
                                {statusLabels[ticket.status] || ticket.status}
                            </span>
                        </div>
                        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-50 mb-4 leading-tight font-display">{ticket.title}</h1>
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                            <Calendar size={16} />
                            <span>Échéance le {ticket.dueDate ? new Date(ticket.dueDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Aucune date assignée'}</span>
                            <span className="mx-2">•</span>
                            <span>ID du Ticket: #{ticket.id}</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setIsEditModalOpen(true)}
                            className="px-4 py-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 text-sm font-medium rounded-lg border border-sky-500/20 transition-all font-display"
                        >
                            Modifier le ticket
                        </button>
                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg border border-red-500/20 transition-all font-display"
                        >
                            Supprimer le ticket
                        </button>
                    </div>
                </div>

                {isEditModalOpen && (
                    <EditTicketModal ticket={ticket} onClose={() => setIsEditModalOpen(false)} />
                )}

                <div className="mb-10">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3 font-display">Description</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">{ticket.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-50 dark:bg-zinc-800/30 rounded-xl p-6 border border-slate-200 dark:border-zinc-800">
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Responsable</label>
                        <div className="flex items-center gap-3 bg-white dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 text-white flex items-center justify-center shadow-sm">
                                <User size={18} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{ticket.assignee}</p>
                                <p className="text-xs text-slate-500">Développeur</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">Étiquettes</label>
                        <div className="flex flex-wrap gap-2">
                            {ticket.tags.map(tag => (
                                <div key={tag} className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-900 rounded-md text-sm text-slate-600 dark:text-slate-400 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all hover:border-sky-500/30">
                                    <Tag size={14} className="text-sky-500" />
                                    {tag}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
