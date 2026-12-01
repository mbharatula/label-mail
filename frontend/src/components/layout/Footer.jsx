import { Link } from "react-router-dom";
import Logo from "../common/Logo";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 md:flex-row">

                <div>
                    <Logo />

                    <p className="mt-2 text-sm text-slate-500">
                        Organize your inbox, your way.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">

                    <Link
                        to="/privacy"
                        className="hover:text-brand-600"
                    >
                        Privacy Policy
                    </Link>

                    <Link
                        to="/terms"
                        className="hover:text-brand-600"
                    >
                        Terms of Service
                    </Link>

                </div>

                <p className="text-sm text-slate-400">
                    © {new Date().getFullYear()} Label Mail
                </p>

            </div>

        </footer>
    );
}