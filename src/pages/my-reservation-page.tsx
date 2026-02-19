import { motion, type Variants } from 'framer-motion';
import { Calendar, Globe, Clock, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

// --- ANIMATIONS ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

function MyReservationPage() {
    const reservations = [
        { ip: "192.168.1.10", host: "SRV-WEB-PROD", date: "18 Fév 2026", expire: "365j", status: "Actif" },
        { ip: "192.168.1.25", host: "DB-MAIN-CLUSTER", date: "15 Fév 2026", expire: "120j", status: "Actif" },
        { ip: "10.0.0.45", host: "VPN-GATEWAY", date: "01 Jan 2026", expire: "12j", status: "Expire bientôt" },
    ];

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-[#f8fafc] font-sans text-slate-700">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            <main className="drawer-content flex flex-col">
                <Header title="Mes Réservations" />

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="p-8 lg:p-12 space-y-10 max-w-7xl mx-auto w-full"
                >
                    {/* EN-TÊTE DE SECTION */}
                    <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-end gap-4">
                        <div className="space-y-2">
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Pool Privé</h2>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Contrôle et gestion de vos baux IP actifs.</p>
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            <button className="btn btn-primary rounded-xl flex-1 md:flex-none px-8 font-black uppercase text-[10px] tracking-widest shadow-xl shadow-primary/20">
                                Nouvelle Réservation
                            </button>
                        </div>
                    </motion.div>

                    {/* GRILLE DES RÉSERVATIONS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {reservations.map((res, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <div className="p-4 bg-slate-50 rounded-2xl text-slate-900 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                        <Globe size={24} />
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <span className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${res.status === "Actif" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                                            }`}>
                                            {res.status}
                                        </span>
                                        <button className="mt-4 text-slate-300 hover:text-slate-900 transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <h3 className="text-2xl font-mono font-black text-slate-900 tracking-tight">{res.ip}</h3>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{res.host}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-50">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Calendar size={12} />
                                            <span className="text-[9px] font-black uppercase tracking-tighter">Créé le</span>
                                        </div>
                                        <p className="text-[11px] font-black text-slate-900 uppercase">{res.date}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Clock size={12} />
                                            <span className="text-[9px] font-black uppercase tracking-tighter">Expiration</span>
                                        </div>
                                        <p className="text-[11px] font-black text-slate-900 uppercase">{res.expire}</p>
                                    </div>
                                </div>

                                <button className="w-full mt-8 flex items-center justify-center gap-2 py-4 bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                                    Détails avancés <ArrowUpRight size={14} />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* ZONE INFO ÉPURÉE */}
                    <motion.div variants={itemVariants} className="bg-slate-900 rounded-2xl p-10 text-white relative overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="space-y-4 text-center md:text-left">
                                <h4 className="text-2xl font-black uppercase tracking-tight">Besoin d'un subnet dédié ?</h4>
                                <p className="text-slate-400 text-sm font-medium max-w-md italic">
                                    "La simplicité est la sophistication suprême." — Nos experts sont là pour configurer vos VLANs personnalisés.
                                </p>
                            </div>
                            <button className="btn bg-white hover:bg-slate-100 text-slate-900 border-none rounded-2xl px-10 font-black uppercase text-[10px] tracking-widest h-14">
                                Contacter le Support
                            </button>
                        </div>
                        {/* Motif géométrique discret */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
                    </motion.div>
                </motion.div>
            </main>

            <Sidebar />
        </div>
    );
}

export default MyReservationPage;