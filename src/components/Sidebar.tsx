import React, { type ReactElement } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    Hash,
    BookmarkCheck,
    Settings,
    LogOut
} from 'lucide-react';

interface NavItem {
    label: string;
    path: string;
    icon: ReactElement;
}

const Sidebar: React.FC = () => {
    const location = useLocation();

    // Configuration des menus pour une maintenance facile
    const mainMenus: NavItem[] = [
        { label: "Tableau de bord", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
        { label: "Adresses IP", path: "/address", icon: <Hash size={18} /> },
        { label: "Réservations", path: "/reservation", icon: <BookmarkCheck size={18} /> },
        { label: "Mes réservations", path: "/my-reservation", icon: <BookmarkCheck size={18} /> },
    ];

    const bottomMenus: NavItem[] = [
        { label: "Paramètres", path: "/setting", icon: <Settings size={18} /> },
    ];

    // Fonction utilitaire pour le style dynamique
    const getLinkClass = (path: string) => {
        const isActive = location.pathname === path;
        const baseClass = "flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200";

        return isActive
            ? `${baseClass} bg-secondary text-white shadow-lg shadow-secondary/20`
            : `${baseClass} text-slate-400 hover:bg-white/5 hover:text-white`;
    };

    return (
        <aside className="drawer-side z-30">
            <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
            <div className="w-72 h-full bg-primary text-slate-300 flex flex-col shadow-2xl">

                {/* Branding */}
                <div className="px-4 py-6 flex items-center gap-3">
                    <span className="text-xl font-black text-white tracking-tighter uppercase">
                        RMS<span className="text-secondary px-2">International</span>
                    </span>
                </div>

                {/* Navigation Principale */}
                <nav className="flex-1 px-4 mt-4">
                    <ul className="space-y-3">
                        {mainMenus.map((item) => (
                            <li key={item.path}>
                                <Link replace to={item.path} className={getLinkClass(item.path)}>
                                    {item.icon}
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Navigation Basse */}
                <div className="p-4 mt-auto space-y-1">
                    <div className="h-px bg-white/10 mx-4 mb-4"></div>
                    <ul className="space-y-1">
                        {bottomMenus.map((item) => (
                            <li key={item.path}>
                                <Link replace to={item.path} className={getLinkClass(item.path)}>
                                    {item.icon}
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-secondary hover:bg-secondary/10 transition-all font-bold text-xs uppercase tracking-wider">
                                <LogOut size={18} />
                                Déconnexion
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;