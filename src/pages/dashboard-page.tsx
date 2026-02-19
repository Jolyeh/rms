import { motion, type Variants } from 'framer-motion';
import { Hash, BookmarkCheck, CircleDot, Activity } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import Header from '../components/Header';

// --- CONFIGURATION DES ANIMATIONS ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 }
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

function DashboardPage() {
    const recentActivities = [
        { ip: "192.168.1.1", status: "Réservée", badge: "badge-secondary", host: "Gateway-Primary" },
        { ip: "192.168.1.45", status: "Disponible", badge: "badge-primary", host: "-" },
        { ip: "192.168.1.12", status: "Réservée", badge: "badge-secondary", host: "Workstation-04" },
    ];

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-[#f8fafc] font-sans text-slate-700">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            <main className="drawer-content flex flex-col">
                <Header title="Tableau de bord" />

                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="p-8 space-y-8"
                >
                    {/* EN-TÊTE AVEC ANIMATION */}
                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Vue d'ensemble</h2>
                        <p className="text-sm text-slate-500 font-medium">Statistiques en temps réel du réseau principal.</p>
                    </motion.div>

                    {/* STATS CLÉS (Les délais sont gérés par StatCard ou staggerChildren) */}
                    <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard label="Total IP" val="254" sub="Masque /24" icon={<Hash />} color="bg-slate-900" text="text-white" delay={0} />
                        <StatCard label="Disponible" val="182" sub="71.6% du pool" icon={<CircleDot />} color="bg-primary" text="text-primary-content" delay={0.1} />
                        <StatCard label="Réservées" val="72" sub="28.4% utilisé" icon={<BookmarkCheck />} color="bg-secondary" text="text-secondary-content" delay={0.2} />
                    </motion.div>

                    {/* CONTENU SECTION */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* TABLE ACTIVITÉS ANIMÉE */}
                        <motion.div 
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-shadow hover:shadow-xl hover:shadow-slate-200/50"
                        >
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h2 className="text-sm font-black uppercase tracking-widest text-slate-900">Activités récentes</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="table w-full">
                                    <thead>
                                        <tr className="text-[10px] uppercase text-slate-400 border-none font-black tracking-widest">
                                            <th className="pl-6">Adresse IP</th>
                                            <th>Statut</th>
                                            <th>Hostname</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {recentActivities.map((row, idx) => (
                                            <motion.tr 
                                                key={idx}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 + idx * 0.1 }}
                                                className="hover:bg-slate-50/50 border-slate-100 transition-colors"
                                            >
                                                <td className="pl-6 font-mono font-bold text-slate-600">{row.ip}</td>
                                                <td><span className={`badge ${row.badge} badge-sm font-bold text-[10px] py-2 px-3 uppercase`}>{row.status}</span></td>
                                                <td className="text-slate-500 font-bold uppercase text-[11px] tracking-tight">{row.host}</td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>

                        {/* WIDGET SYSTÈME ANIMÉ */}
                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                                <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6 flex items-center gap-2">
                                    <Activity size={16} className="text-secondary animate-pulse" /> Performance
                                </h2>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-[11px] font-bold uppercase mb-2">
                                            <span className="text-slate-400">Charge Serveur</span>
                                            <span className="text-slate-900 font-black">24%</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }} 
                                                animate={{ width: "24%" }} 
                                                transition={{ duration: 1.5, ease: "circOut", delay: 0.5 }}
                                                className="h-full bg-secondary" 
                                            />
                                        </div>
                                    </div>
                                    
                                    <motion.div 
                                        whileHover={{ scale: 1.02 }}
                                        className="p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-slate-100/50"
                                    >
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Synchronisation</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-2 h-2 rounded-full bg-secondary animate-ping" />
                                            <p className="text-sm font-black text-slate-900 uppercase">Opérationnel</p>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </main>
            <Sidebar />
        </div>
    );
}

export default DashboardPage;