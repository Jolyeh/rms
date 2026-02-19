import React from 'react';
import { motion, type Variants } from "framer-motion";
import { User, Lock, Save, Camera } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// --- CONFIGURATION DES ANIMATIONS ---
const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: { 
            duration: 0.5, 
            ease: "easeOut" 
        }
    }
};

const SettingPage: React.FC = () => {
    return (
        <div className="drawer lg:drawer-open min-h-screen bg-[#f8fafc] font-sans text-slate-700">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            <main className="drawer-content flex flex-col">
                <Header title="Paramètres" />

                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="p-8 space-y-8"
                >
                    {/* EN-TÊTE DE PAGE */}
                    <motion.div variants={itemVariants}>
                        <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Mon Compte</h2>
                        <p className="text-sm text-slate-500 font-medium">Mise à jour des informations personnelles et sécurité.</p>
                    </motion.div>

                    {/* GRILLE PRINCIPALE */}
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                        
                        {/* SECTION PROFIL */}
                        <motion.div 
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-xl hover:shadow-slate-200/50"
                        >
                            <div>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="relative group">
                                        <motion.div 
                                            whileHover={{ scale: 1.05 }}
                                            className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-primary/20"
                                        >
                                            AD
                                        </motion.div>
                                        <motion.button 
                                            whileTap={{ scale: 0.9 }}
                                            className="absolute -bottom-1 -right-1 p-1.5 bg-white border border-slate-200 rounded-lg shadow-md hover:text-primary transition-all"
                                        >
                                            <Camera size={12} />
                                        </motion.button>
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2 leading-none">
                                            <User size={14} /> Profil Utilisateur
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-2">Dernière connexion: Aujourd'hui</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-5">
                                    <div className="form-control">
                                        <label className="label py-1">
                                            <span className="label-text text-[10px] font-black uppercase text-slate-400">Nom Complet</span>
                                        </label>
                                        <input type="text" defaultValue="Admin RMS" className="input input-bordered w-full rounded-xl border-slate-200 font-bold text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label py-1">
                                            <span className="label-text text-[10px] font-black uppercase text-slate-400">Email Professionnel</span>
                                        </label>
                                        <input type="email" defaultValue="admin@rms-international.com" className="input input-bordered w-full rounded-xl border-slate-200 font-bold text-sm focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <motion.button 
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn btn-primary w-full rounded-xl font-black uppercase text-xs tracking-widest gap-2 shadow-lg shadow-primary/20"
                                >
                                    <Save size={18} /> Sauvegarder les modifications
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* SECTION SÉCURITÉ */}
                        <motion.div 
                            variants={itemVariants}
                            whileHover={{ y: -4 }}
                            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-xl hover:shadow-slate-200/50"
                        >
                            <div>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
                                        <Lock size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-secondary flex items-center gap-2 leading-none">
                                            <Lock size={14} /> Sécurité
                                        </h3>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-2">Niveau de protection: Élevé</p>
                                    </div>
                                </div>
                                
                                <div className="space-y-5">
                                    <div className="form-control">
                                        <label className="label py-1">
                                            <span className="label-text text-[10px] font-black uppercase text-slate-400">Ancien mot de passe</span>
                                        </label>
                                        <input type="password" placeholder="••••••••" className="input input-bordered w-full rounded-xl border-slate-200 font-bold outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/5 transition-all" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label py-1">
                                            <span className="label-text text-[10px] font-black uppercase text-slate-400">Nouveau mot de passe</span>
                                        </label>
                                        <input type="password" placeholder="••••••••" className="input input-bordered w-full rounded-xl border-slate-200 font-bold outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/5 transition-all" />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <motion.button 
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn btn-secondary w-full rounded-xl font-black uppercase text-xs tracking-widest shadow-lg shadow-secondary/20"
                                >
                                    Mettre à jour l'accès
                                </motion.button>
                            </div>
                        </motion.div>

                    </div>
                </motion.div>
            </main>
            <Sidebar />
        </div>
    );
};

export default SettingPage;