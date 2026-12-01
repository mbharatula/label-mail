import { Link, useLocation } from "react-router-dom";
import { Menu, UserCircle } from "lucide-react";
import useBackendHealth from "../../hooks/useBackendHealth";
const pageTitles = {
    "/dashboard": "Dashboard",
    "/rules": "Rules",
    "/activity": "Activity",
    "/account": "Account",
    "/settings": "Settings"
};

export default function DashboardHeader({ onMenuClick }) {
    const { pathname } = useLocation();
    const title = pageTitles[pathname] || "Workspace";

    return (
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-8">

            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu size={24} />
                </button>

                <h1 className="text-xl font-semibold tracking-tight text-slate-900">
                    {title}
                </h1>
            </div>

            <div className="flex items-center gap-4">

            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">

                <span
                    className={`h-2 w-2 rounded-full ${statusConfig[status].color}`}
                />

                <span className="text-xs font-medium text-slate-600">
                    {statusConfig[status].label}
                </span>

            </div>

                <div className="h-8 w-px bg-slate-200" />

                <Link
                    to="/account"
                    className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-slate-100"
                    aria-label="Account"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                        <UserCircle size={24} />
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            Local User
                        </p>

                        <p className="text-xs text-slate-500">
                            Single-user mode
                        </p>
                    </div>
                </Link>

            </div>
        </header>
    );
}

// eslint-disable-next-line react-hooks/rules-of-hooks
const status = useBackendHealth();

const statusConfig = {
    checking: {
        label: "Connecting",
        color: "bg-amber-500"
    },
    online: {
        label: "Backend Online",
        color: "bg-emerald-500"
    },
    offline: {
        label: "Backend Offline",
        color: "bg-red-500"
    }
};