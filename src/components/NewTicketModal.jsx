import { useState } from 'react';
import { useTickets } from '../hooks/useTickets';
import { X } from 'lucide-react';

export function NewTicketModal({ onClose }) {
    const { createTicket } = useTickets();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Minor');
    const [status, setStatus] = useState('Backlog');
    const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
    const [tags, setTags] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTicket({
                title,
                description,
                priority,
                status,
                dueDate,
                tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : ['Nouveau'],
                assignee: 'Non assigné',
            });
            onClose();
        } catch (error) {
            alert('Échec de la création du ticket');
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-lg shadow-2xl">
                <div className="flex justify-between items-center p-6 border-b border-zinc-200 dark:border-zinc-800">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 font-display">Créer un nouveau ticket</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Titre</label>
                        <input
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50 h-24 resize-none"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Priorité</label>
                            <select
                                value={priority}
                                onChange={e => setPriority(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50"
                            >
                                <option value="Minor">Mineure</option>
                                <option value="Major">Majeure</option>
                                <option value="Critical">Critique</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Statut</label>
                            <select
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50"
                            >
                                <option value="Backlog">À faire</option>
                                <option value="In Progress">En cours</option>
                                <option value="Done">Terminé</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Date d'échéance</label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={e => setDueDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-500 mb-1">Tags (séparés par des virgules)</label>
                        <input
                            type="text"
                            value={tags}
                            onChange={e => setTags(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/50"
                            placeholder="ex: Bug, Feature"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-600 transition-colors"
                        >
                            Créer le ticket
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
