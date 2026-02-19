import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { hideLoader, showLoader } from '../utils/loader';

function RegisterPage() {

    const navigate = useNavigate();

    function register(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);

        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;

        // Validation basique
        if (!name || !email || !password || !confirmPassword) {
            toast.error('Veuillez remplir tous les champs du formulaire.');
            return;
        }

        if (password !== confirmPassword) {
            toast.error('Les mots de passe ne correspondent pas.');
            return;
        }

        showLoader();
        setTimeout(() => {
            hideLoader();
            navigate('/dashboard', { replace: true });
            form.reset();
        }, 5000);
    }

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-4 relative overflow-hidden">

            {/* Décoration de fond (Cercles flous) */}
            <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="card w-full max-w-md bg-base-200 shadow-2xl border border-base-300"
            >
                <div className="card-body p-8">
                    {/* Logo & Header */}
                    <div className="flex flex-col items-start mb-8">
                        <h1 className="text-3xl font-black italic uppercase tracking-tighter text-center">
                            RMS <span className="text-secondary">International</span>
                        </h1>
                        <p className="text-sm opacity-60 font-medium italic mt-1 text-center">
                            Créez votre compte pour reserver des IP.
                        </p>
                    </div>

                    {/* Formulaire */}
                    <form className="space-y-4" onSubmit={register}>
                        <div className='flex gap-4'>
                            <div className="form-control w-full">
                                <label className="label mb-2">
                                    <span className="label-text font-bold italic text-xs opacity-70">Nom complet</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        name='name'
                                        className="input input-bordered w-full focus:border-primary transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div className="form-control w-full">
                                <label className="label mb-2">
                                    <span className="label-text font-bold italic text-xs opacity-70">Email</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name='email'
                                        placeholder="johndoe@gmail.com"
                                        className="input input-bordered w-full focus:border-primary transition-all font-medium"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-control w-full">
                            <label className="label mb-2">
                                <span className="label-text font-bold italic text-xs opacity-70">Mot de passe</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name='password'
                                    placeholder="••••••••"
                                    className="input input-bordered w-full focus:border-secondary transition-all"
                                />
                            </div>
                        </div>

                        <div className="form-control w-full">
                            <label className="label mb-2">
                                <span className="label-text font-bold italic text-xs opacity-70">Confirmer le mot de passe</span>
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name='confirmPassword'
                                    placeholder="••••••••"
                                    className="input input-bordered w-full focus:border-secondary transition-all"
                                />
                            </div>
                        </div>

                        <div className="mt-6">
                            <button type='submit' className="btn btn-primary w-full shadow-lg shadow-primary/30 group">
                                S'inscrire
                            </button>
                        </div>
                    </form>

                    {/* Divider & Social/Register */}
                    <div className="divider text-xs font-bold opacity-30 italic uppercase my-6">Ou</div>

                    <div className="text-center">
                        <p className="text-sm font-medium opacity-70 italic">
                            Déjà inscrit ?
                            <Link to="/login" replace className="text-secondary font-black hover:underline ml-2">
                                Se connecter
                            </Link>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default RegisterPage;