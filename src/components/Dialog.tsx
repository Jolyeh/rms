function Dialog() {
    return (
        <dialog id="loader_global_modal" className="modal border-none outline-none">
            <div className="modal-box bg-transparent shadow-none border-none p-0 max-w-none w-screen h-screen max-h-none flex items-center justify-center overflow-hidden">

                {/* Conteneur relatif pour le Halo et le contenu */}
                <div className="relative flex flex-col items-center justify-center">

                    {/* Effet de halo - Centré absolument derrière */}
                    <div className="absolute w-64 h-64 bg-primary/20 rounded-full blur-[80px] animate-pulse pointer-events-none"></div>

                    {/* Contenu principal */}
                    <div className="relative z-10 flex flex-col items-center">
                        <span className="loading loading-bars loading-md text-secondary scale-[2]"></span>

                        <div className="mt-12 flex flex-col items-center gap-2">
                            <span className="text-[10px] uppercase tracking-[0.4em] font-black  text-primary">
                                RMS International
                            </span>
                            <span className="text-sm font-light tracking-[0.2em] opacity-90 text-base-content uppercase">
                                Veuillez patienter
                            </span>
                        </div>
                    </div>
                </div>

                {/* Barre de progression en haut de l'écran */}
                <div className="absolute top-0 left-0 w-full h-1 bg-base-100/10 overflow-hidden">
                    <div className="h-full bg-primary animate-progress-loading shadow-[0_0_15px_rgba(var(--p),0.5)]"></div>
                </div>
            </div>

            {/* Backdrop avec le flou (C'est lui qui fait l'effet de vitre) */}
            <form method="dialog" className="modal-backdrop bg-base-100/30 backdrop-blur-xl">
                <button className="cursor-default outline-none">close</button>
            </form>
        </dialog>
    );
}

export default Dialog;