import { Menu } from "lucide-react";

function Header(prosps: { title: string }) {
    return (
        <header className="navbar flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 px-8 py-4">
            <div className="flex items-center gap-2">
                <label htmlFor="dashboard-drawer" className="lg:hidden cursor-pointer btn btn-ghost p-2">
                    <Menu size={20} />
                </label>
                <div className="relative w-full max-w-sm md:block text-xl font-bold">
                    {prosps.title}
                </div>
            </div>
            <div className="flex-none gap-3">
                <div className="flex items-center gap-3 pl-2">
                    <div className="avatar">
                        <div className="w-10 text-white font-bold flex items-center justify-center rounded-xl ring ring-primary bg-primary ring-offset-base-100 ring-offset-2">
                            D
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;