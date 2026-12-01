import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
    return (
        <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Mail size={21} strokeWidth={2} />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900">
                Label<span className="text-brand-600">Mail</span>
            </span>
        </Link>
    );
}