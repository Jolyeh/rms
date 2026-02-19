import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';

function NotFoundPage() {
    return (
        <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-4">
            {/* Animation du texte 404 */}
            <motion.h1
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-[10rem] font-black italic text-primary leading-none"
            >
                404
            </motion.h1>

            {/* Texte et Bouton */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
            >
                <h2 className="text-2xl font-bold italic mb-6">
                    Oups ! Cette page n'existe pas.
                </h2>

                <Link to="/" className="btn btn-primary btn-outline italic gap-3 group">
                    <MoveLeft className="group-hover:-translate-x-1 transition-transform" />
                    Retour à l'accueil
                </Link>
            </motion.div>
        </div>
    );
}

export default NotFoundPage;