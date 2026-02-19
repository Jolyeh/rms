import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Plus, Filter, Trash2, Edit3, Search } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

// --- ANIMATIONS CONFIG ---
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

const rowVariants: Variants = {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 10, transition: { duration: 0.2 } }
};

const AddressPage: React.FC = () => {
    const [ipList, setIpList] = useState([
        { ip: "192.168.1.1", status: "Réservée", type: "Statique", host: "Gateway-Main" },
        { ip: "192.168.1.10", status: "Disponible", type: "DHCP", host: "-" },
        { ip: "192.168.1.25", status: "Réservée", type: "Statique", host: "SRV-DATA-01" },
    ]);

    function addAddress(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        const newEntry = {
            ip: formData.get("ip") as string,
            status: formData.get("status") as string,
            type: formData.get("type") as string,
            host: (formData.get("host") as string) || "-"
        };

        setIpList(prev => [newEntry, ...prev]);

        const modalCheckbox = document.getElementById("add_ip_modal") as HTMLInputElement;
        if (modalCheckbox) modalCheckbox.checked = false;
        form.reset();
    }

    const removeAddress = (ip: string) => {
        setIpList(prev => prev.filter(item => item.ip !== ip));
    };

    return (
        <div className="drawer lg:drawer-open min-h-screen bg-[#f8fafc] font-sans text-slate-700">
            <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

            <main className="drawer-content flex flex-col">
                <Header title="Adresses IP" />

                <motion.div 
                    initial="hidden" 
                    animate="visible" 
                    variants={containerVariants} 
                    className="p-8 space-y-6"
                >
                    {/* Header Section */}
                    <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Gestion du pool</h2>
                            <p className="text-sm text-slate-500 font-medium">Visualisation de l'ensemble des adresses configurées.</p>
                        </div>
                        <motion.label 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            htmlFor="add_ip_modal" 
                            className="btn btn-primary rounded-xl font-bold uppercase text-xs tracking-wider gap-2 shadow-lg shadow-primary/20"
                        >
                            <Plus size={18} /> Ajouter une IP
                        </motion.label>
                    </motion.div>

                    {/* Filtres & Recherche */}
                    <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input type="text" placeholder="Rechercher une adresse..." className="input input-bordered w-full pl-10 h-11 bg-white rounded-xl border-slate-200 focus:border-primary transition-all outline-none font-bold text-sm" />
                        </div>
                        <button className="btn btn-outline border-slate-200 bg-white hover:bg-slate-50 rounded-xl gap-2 font-bold uppercase text-xs">
                            <Filter size={18} /> Filtres
                        </button>
                    </motion.div>

                    {/* Tableau Principal */}
                    <motion.div variants={itemVariants} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="table w-full">
                                <thead className="bg-slate-50/50">
                                    <tr className="text-[10px] uppercase text-slate-400 border-none font-black tracking-widest">
                                        <th className="pl-6 py-4">Adresse IP</th>
                                        <th>Statut</th>
                                        <th>Type</th>
                                        <th>Hostname</th>
                                        <th className="text-right pr-6">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm font-medium">
                                    <AnimatePresence mode="popLayout">
                                        {ipList.map((item) => (
                                            <motion.tr 
                                                key={item.ip}
                                                layout
                                                variants={rowVariants}
                                                initial="initial"
                                                animate="animate"
                                                exit="exit"
                                                className="hover:bg-slate-50/50 border-slate-100 transition-colors"
                                            >
                                                <td className="pl-6 font-mono font-bold text-slate-600">{item.ip}</td>
                                                <td>
                                                    <span className={`badge badge-sm font-bold text-[10px] py-2 px-3 uppercase ${item.status === "Disponible" ? "badge-primary" : "badge-secondary"}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                                <td className="text-slate-500 uppercase text-[10px] font-black tracking-wider">{item.type}</td>
                                                <td className="text-slate-500 font-bold">{item.host}</td>
                                                <td className="text-right pr-6">
                                                    <div className="flex justify-end gap-1">
                                                        <motion.button whileHover={{ scale: 1.2, color: "#2563eb" }} className="btn btn-ghost btn-square btn-xs text-slate-400">
                                                            <Edit3 size={16} />
                                                        </motion.button>
                                                        <motion.button 
                                                            whileHover={{ scale: 1.2, color: "#ef4444" }} 
                                                            onClick={() => removeAddress(item.ip)}
                                                            className="btn btn-ghost btn-square btn-xs text-slate-400"
                                                        >
                                                            <Trash2 size={16} />
                                                        </motion.button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </motion.div>
            </main> {/* Correction de la balise fermante ici */}

            <Sidebar />

            {/* --- MODAL DAISYUI --- */}
            <input type="checkbox" id="add_ip_modal" className="modal-toggle" />
            <div className="modal" role="dialog">
                <div className="modal-box bg-white rounded-3xl p-8 max-w-md shadow-2xl">
                    <h3 className="text-xl font-black tracking-tight text-slate-900 mb-2 uppercase">Nouvelle IP</h3>
                    <p className="text-sm text-slate-500 font-medium mb-6">Ajouter manuellement une adresse au pool.</p>

                    <form onSubmit={addAddress} className="space-y-4">
                        <div className="form-control">
                            <label className="label py-1"><span className="label-text text-[10px] font-black uppercase text-slate-400">Adresse IP</span></label>
                            <input type="text" name="ip" required placeholder="192.168.1.XXX" className="input input-bordered w-full rounded-xl border-slate-200 font-mono font-bold" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label py-1"><span className="label-text text-[10px] font-black uppercase text-slate-400">Statut</span></label>
                                <select name="status" className="select select-bordered w-full rounded-xl border-slate-200 font-bold text-xs uppercase">
                                    <option>Disponible</option>
                                    <option>Réservée</option>
                                </select>
                            </div>
                            <div className="form-control">
                                <label className="label py-1"><span className="label-text text-[10px] font-black uppercase text-slate-400">Type</span></label>
                                <select name="type" className="select select-bordered w-full rounded-xl border-slate-200 font-bold text-xs uppercase">
                                    <option>Statique</option>
                                    <option>DHCP</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label py-1"><span className="label-text text-[10px] font-black uppercase text-slate-400">Hostname</span></label>
                            <input type="text" name="host" placeholder="SRV-WEB-01" className="input input-bordered w-full rounded-xl border-slate-200 font-bold" />
                        </div>

                        <div className="modal-action mt-8 flex gap-3">
                            <label htmlFor="add_ip_modal" className="btn btn-ghost rounded-xl font-black uppercase text-[10px] flex-1">Annuler</label>
                            <button type="submit" className="btn btn-primary rounded-xl font-black uppercase text-[10px] flex-1 shadow-lg shadow-primary/20">Confirmer</button>
                        </div>
                    </form>
                </div>
                <label className="modal-backdrop" htmlFor="add_ip_modal">Close</label>
            </div>
        </div>
    );
};

export default AddressPage;