import { motion, type Variants } from "framer-motion";
import { Calendar, Clock, User, ShieldCheck, MoreHorizontal } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// --- CONFIGURATION DES ANIMATIONS ---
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
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

const tableRowVariants: Variants = {
    hidden: { x: -10, opacity: 0 },
    visible: {
        x: 0,
        opacity: 1,
        transition: { duration: 0.3 }
    }
};

function ReservationPage() {
    const reservations = [
        { 
            ip: "192.168.1.50", 
            user: "Jean Dupont", 
            service: "Équipe Dev", 
            expiry: "24 Fév 2026", 
            status: "Actif",
            priority: "Haute"
        },
        { 
            ip: "10.0.0.15", 
            user: "Service Backup", 
            service: "Infrastructure", 
            expiry: "Permanent", 
            status: "Statique",
            priority: "Critique"
        },
        { 
            ip: "192.168.1.102", 
            user: "Sophie Martin", 
            service: "Marketing", 
            expiry: "Dans 2h", 
            status: "Expire bientôt",
            priority: "Basse"
        },
    ];

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-[#f8fafc] font-sans text-slate-700">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            <main className="drawer-content flex flex-col">
                <Header title="Réservations" />

                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="p-8 space-y-8"
                >
                    {/* En-tête de section */}
                    <motion.div variants={itemVariants} className="flex justify-between items-end">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Baux et Réservations</h2>
                            <p className="text-sm text-slate-500 font-medium">Suivi des attributions d'adresses IP par utilisateur et service.</p>
                        </div>
                        <motion.div 
                            whileHover={{ scale: 1.05 }}
                            className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3 shadow-sm"
                        >
                            <Clock className="text-secondary" size={20} />
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 leading-none">Total Réservé</p>
                                <p className="text-lg font-black text-slate-900 leading-none mt-1">42</p>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Liste des réservations animée */}
                    <motion.div 
                        variants={itemVariants}
                        className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Registre des attributions</h3>
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn btn-ghost btn-xs font-bold uppercase text-primary"
                            >
                                Exporter CSV
                            </motion.button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="table w-full">
                                <thead>
                                    <tr className="text-[10px] uppercase text-slate-400 border-none font-black tracking-widest">
                                        <th className="pl-6 py-4">Utilisateur / Service</th>
                                        <th>Adresse IP</th>
                                        <th>Échéance</th>
                                        <th>Priorité</th>
                                        <th>Statut</th>
                                        <th className="text-right pr-6">Action</th>
                                    </tr>
                                </thead>
                                <motion.tbody className="text-sm font-medium">
                                    {reservations.map((res, idx) => (
                                        <motion.tr 
                                            key={idx} 
                                            variants={tableRowVariants}
                                            className="hover:bg-slate-50/50 border-slate-100 transition-colors cursor-default"
                                        >
                                            <td className="pl-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                        <User size={16} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 uppercase text-xs tracking-tight">{res.user}</p>
                                                        <p className="text-[10px] text-slate-400 font-bold uppercase">{res.service}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="font-mono font-bold text-primary">{res.ip}</td>
                                            <td>
                                                <div className="flex items-center gap-2 text-slate-500">
                                                    <Calendar size={14} />
                                                    <span className="text-xs font-bold uppercase">{res.expiry}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`text-[10px] font-black uppercase ${
                                                    res.priority === 'Critique' ? 'text-error' : 'text-slate-400'
                                                }`}>
                                                    {res.priority}
                                                </span>
                                            </td>
                                            <td>
                                                <div className={`badge badge-sm font-bold text-[10px] uppercase py-2 px-3 ${
                                                    res.status === 'Expire bientôt' ? 'badge-warning' : 'badge-secondary'
                                                }`}>
                                                    {res.status}
                                                </div>
                                            </td>
                                            <td className="text-right pr-6">
                                                <motion.button whileHover={{ rotate: 90 }} className="btn btn-ghost btn-square btn-sm">
                                                    <MoreHorizontal size={18} className="text-slate-400" />
                                                </motion.button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </motion.tbody>
                            </table>
                        </div>
                    </motion.div>

                    {/* Aide visuelle / Légende animée */}
                    <motion.div 
                        variants={itemVariants}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                        <motion.div 
                            whileHover={{ scale: 1.01 }}
                            className="p-6 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-start gap-4"
                        >
                            <div className="p-3 bg-secondary text-white rounded-xl shadow-lg shadow-secondary/20">
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h4 className="font-black uppercase text-sm text-slate-900 tracking-tight">Sécurité des baux</h4>
                                <p className="text-xs font-medium text-slate-500 mt-1 leading-relaxed">
                                    Les adresses marquées comme <span className="text-secondary font-bold font-mono uppercase">Statique</span> ne sont jamais libérées automatiquement par le serveur DHCP.
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </main>
            <Sidebar />
        </div>
    );
}

export default ReservationPage;