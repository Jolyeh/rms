import { useState } from 'react';
import { motion, type Variants, AnimatePresence } from 'framer-motion';
import { Globe, X, CheckCircle2 } from 'lucide-react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

// --- ANIMATIONS ---
const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

function HomePage() {
    const navigate = useNavigate();
    const [selectedIP, setSelectedIP] = useState<string | null>(null);

    const toLogin = () => navigate("/login");
    
    const previewIPs = [
        { ip: "192.168.1.10", status: "Disponible", type: "DHCP" },
        { ip: "192.168.1.15", status: "Disponible", type: "Statique" },
        { ip: "192.168.1.20", status: "Disponible", type: "DHCP" },
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-primary/20">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-white overflow-hidden">
                <div className="absolute top-0 right-0 w-125 h-125 bg-primary/5 rounded-full blur-[120px] -z-10" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="space-y-10 text-center lg:text-left">
                            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-slate-900 uppercase leading-tight">
                                Réservez des <br />
                                <span className="text-secondary italic">Adresses IP</span>
                            </motion.h1>
                            <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                Optimisez votre infrastructure réseau avec une clarté absolue. Une plateforme pensée pour la performance et la simplicité.
                            </motion.p>
                            <motion.div variants={fadeInUp}>
                                <button onClick={toLogin} className="btn btn-secondary btn-lg rounded-xl px-12 font-black uppercase text-xs tracking-widest shadow-xl shadow-secondary/10">
                                    Démarrer 
                                </button>
                            </motion.div>
                            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-8 pt-10 border-t border-slate-100 max-w-md mx-auto lg:mx-0">
                                {["99.9%", "0ms", "256-bit"].map((stat, i) => (
                                    <div key={i}>
                                        <p className="text-xl font-black text-primary">{stat}</p>
                                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">{i === 0 ? "Fiabilité" : i === 1 ? "Latence" : "Sécurité"}</p>
                                    </div>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Visuel Interface */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative hidden lg:block">
                            <div className="bg-slate-50 rounded-[3rem] p-8 border border-slate-100 shadow-sm">
                                <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-50">
                                    <div className="flex justify-between items-center mb-10 text-[9px] font-black uppercase tracking-widest">
                                        <div className="flex gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-200" /><div className="w-2 h-2 rounded-full bg-slate-200" /></div>
                                        <div className="h-6 px-3 bg-primary/10 text-primary rounded-full flex items-center">Connecté</div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="p-4 bg-slate-50 rounded-xl">
                                            <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Passerelle</p>
                                            <p className="text-lg font-mono font-black text-secondary">192.168.1.1</p>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="h-full w-1/3 bg-secondary" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- IP RESERVATION --- */}
            <section id='ip' className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl font-black uppercase tracking-tight">Adresses disponibles</h2>
                        <p className="text-slate-500 font-medium">Réservez instantanément votre prochain bail.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {previewIPs.map((item, idx) => (
                            <motion.div key={idx} whileHover={{ y: -10 }} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm transition-all group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-primary/5 rounded-xl text-primary"><Globe size={24} /></div>
                                    <span className="badge badge-primary badge-sm font-black text-[10px] py-3 px-4 uppercase">{item.status}</span>
                                </div>
                                <h3 className="text-2xl font-mono font-black text-slate-900 mb-1">{item.ip}</h3>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-8">{item.type} ALLOCATION</p>
                                <button 
                                    onClick={() => setSelectedIP(item.ip)}
                                    className="w-full btn btn-outline border-slate-200 hover:bg-primary hover:border-primary hover:text-white rounded-xl font-black uppercase text-[10px] tracking-widest"
                                >
                                    Réserver maintenant
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- MODAL DE RÉSERVATION --- */}
            <AnimatePresence>
                {selectedIP && (
                    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedIP(null)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        />
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative bg-white w-full max-w-md rounded-2xl p-10 shadow-2xl border border-slate-100"
                        >
                            <button onClick={() => setSelectedIP(null)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors">
                                <X size={20} />
                            </button>

                            <div className="text-center space-y-6">
                                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <CheckCircle2 size={32} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Confirmer la réservation</h3>
                                    <p className="text-slate-500 font-medium text-sm mt-2">Vous êtes sur le point de réserver l'adresse :</p>
                                    <p className="text-xl font-mono font-black text-primary mt-1">{selectedIP}</p>
                                </div>

                                <div className="space-y-3">
                                    <button 
                                        onClick={() => {
                                            // Action de réservation ici
                                            setSelectedIP(null);
                                        }}
                                        className="w-full btn btn-primary h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-primary/20"
                                    >
                                        Confirmer et Continuer
                                    </button>
                                    <button onClick={() => setSelectedIP(null)} className="w-full text-xs font-black uppercase text-slate-400 tracking-widest hover:text-slate-900 transition-colors">
                                        Annuler
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
}

export default HomePage;