import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const toLogin = () => {
        navigate("/login");
    }

    const menuVariants = {
        closed: { opacity: 0, y: -20, transition: { duration: 0.2 } },
        open: { opacity: 1, y: 0, transition: { duration: 0.3 } }
    };

    return (
        <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

                {/* LOGO & TITRE */}
                <div className="flex items-center gap-2 shrink-0">
                    <img src="/rms.jpg" alt="Logo" className="w-8 h-8 sm:w-10 sm:h-10 rounded-md" />
                    <span className="text-sm sm:text-lg text-primary font-black tracking-tighter uppercase leading-none">
                        RMS International<span className="hidden xs:inline text-slate-900">Group</span>
                    </span>
                </div>

                {/* LIENS DESKTOP */}
                <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <a href="#" className="hover:text-primary transition-colors">Accueil</a>
                    <a href="#ip" className="hover:text-primary transition-colors">Adresses IP</a>
                </div>

                {/* ACTIONS & BURGER */}
                <div className="flex items-center gap-3">
                    <motion.button
                        onClick={toLogin}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="hidden sm:flex btn btn-primary btn-sm md:btn-md rounded-xl font-black uppercase text-[10px] md:text-xs tracking-widest px-4 md:px-8 shadow-lg shadow-primary/20"
                    >
                        Connexion
                    </motion.button>

                    {/* BOUTON BURGER (MOBILE UNIQUEMENT) */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* MENU MOBILE (ANIMÉ) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-xl md:hidden overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-6 font-black uppercase text-[10px] tracking-widest text-slate-500">
                            <a href="#" className="hover:text-primary transition-colors py-2 border-b border-slate-50" onClick={() => setIsOpen(false)}>Accueil</a>
                            <a href="#ip" className="hover:text-primary transition-colors py-2 border-b border-slate-50" onClick={() => setIsOpen(false)}>Adresses IP</a>
                            <Link to="/login" className="btn btn-primary w-full rounded-xl font-black uppercase text-[10px] tracking-widest">
                                Connexion
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

export default Navbar;