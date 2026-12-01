import { Link } from "react-router-dom";
import { Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function Login() {
    return (
        <section className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-6 py-12">

            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                        <Mail size={32} />
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Welcome to Label Mail
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        A more organized inbox starts here.
                    </p>

                </div>

                {/* Google authentication — V3 */}

                <button
                    type="button"
                    disabled
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-700 opacity-60"
                >
                    <svg viewBox="0 0 48 48" className="h-5 w-5">
                        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15z" />
                        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z" />
                        <path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7V15H5.8a20 20 0 0 0 0 18z" />
                        <path fill="#EA4335" d="M24 12c3 0 5.6 1 7.7 3l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15l6.8 5.5C14.2 15.6 18.7 12 24 12z" />
                    </svg>

                    Continue with Google
                </button>

                <p className="mt-2 text-center text-xs text-slate-400">
                    Multi-user authentication coming in V3
                </p>

                {/* Divider */}

                <div className="my-6 flex items-center gap-4">
                    <div className="h-px flex-1 bg-slate-200" />

                    <span className="text-xs font-medium text-slate-400">
                        LOCAL DEVELOPMENT
                    </span>

                    <div className="h-px flex-1 bg-slate-200" />
                </div>

                {/* Temporary dashboard access */}

                <Link
                    to="/dashboard"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700"
                >
                    Continue to Dashboard
                    <ArrowRight size={18} />
                </Link>

                {/* Privacy information */}

                <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4">

                    <ShieldCheck
                        size={20}
                        className="shrink-0 text-brand-600"
                    />

                    <p className="text-xs leading-relaxed text-slate-500">
                        Label Mail is designed to organize emails using
                        metadata rather than email bodies.
                    </p>

                </div>

                <p className="mt-6 text-center text-xs leading-relaxed text-slate-500">
                    Learn more in our{" "}
                    <Link
                        to="/privacy"
                        className="font-medium text-brand-600 hover:underline"
                    >
                        Privacy Policy
                    </Link>
                    {" "}and{" "}
                    <Link
                        to="/terms"
                        className="font-medium text-brand-600 hover:underline"
                    >
                        Terms of Service
                    </Link>
                    .
                </p>

            </div>

        </section>
    );
}