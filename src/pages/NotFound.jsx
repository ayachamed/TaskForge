import { Link } from 'react-router-dom';

export function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center font-sans px-4">
            <h1 className="text-9xl font-bold text-slate-200 dark:text-zinc-800 font-display animate-pulse">404</h1>
            <p className="text-2xl text-slate-500 mt-4 mb-8 font-medium">Page non trouvée</p>
            <Link
                to="/"
                className="px-6 py-3 bg-sky-500 text-white font-bold rounded-xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20 active:scale-95 font-display"
            >
                Retour à l'accueil
            </Link>
        </div>
    );
}
