import { useAuth } from "../context/AuthContext";

export function Profile() {
    const { user } = useAuth();

    if (!user) return <div className="p-10 text-center text-slate-500 font-medium">Non connecté</div>;

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-slate-200 dark:border-zinc-800 p-8 shadow-sm transition-all hover:shadow-md">
                <div className="flex items-center gap-6 mb-8">
                    <div className="w-24 h-24 rounded-full border-4 border-slate-50 dark:border-zinc-950 bg-sky-500/20 flex items-center justify-center text-4xl font-bold text-sky-500 shadow-inner font-display">
                        {user.name?.[0] || user.email?.[0] || 'U'}
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-display">{user.name || 'Utilisateur'}</h1>
                        <p className="text-slate-500 font-medium">{user.email}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-sky-600 mb-4 font-display">Mes Projets</h3>
                        <div className="p-6 bg-slate-50 dark:bg-zinc-800/50 rounded-xl border border-dashed border-slate-300 dark:border-zinc-700 flex items-center justify-center">
                            <p className="text-slate-500 italic text-sm">Aucun projet assigné pour le moment.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
