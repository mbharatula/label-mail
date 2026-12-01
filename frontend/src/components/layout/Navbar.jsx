import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "../common/Logo";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Home", path: "/" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Privacy", path: "/privacy" },
    ];

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">

            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">

                <Logo />

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-sm font-medium text-slate-600 transition hover:text-brand-600"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop login button */}
                <Link
                    to="/login"
                    className="hidden items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 md:flex"
                >
                    Get Started
                    <ArrowRight size={16} />
                </Link>

                {/* Mobile menu button */}
                <button
                    className="rounded-lg p-2 text-slate-700 md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            </nav>

            {/* Mobile navigation */}
            {menuOpen && (
                <div className="space-y-2 border-t border-slate-200 bg-white p-4 md:hidden">

                    {links.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setMenuOpen(false)}
                            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <Link
                        to="/login"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-lg bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
                    >
                        Get Started
                    </Link>

                </div>
            )}

        </header>
    );
}