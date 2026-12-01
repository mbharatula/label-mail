import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    SlidersHorizontal,
    Activity,
    UserCircle,
    Settings,
    ArrowLeft,
    X
} from "lucide-react";

import Logo from "../common/Logo";

const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Rules", path: "/rules", icon: SlidersHorizontal },
    { name: "Activity", path: "/activity", icon: Activity },
    { name: "Account", path: "/account", icon: UserCircle },
    { name: "Settings", path: "/settings", icon: Settings }
];

export default function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
                    border-r border-slate-200 bg-white transition-transform
                    duration-200 lg:translate-x-0
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* Logo */}
                <div className="flex h-18 items-center justify-between border-b border-slate-200 px-6">
                    <Logo />

                    <button
                        onClick={onClose}
                        className="text-slate-500 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Workspace
                    </p>

                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-3
                                    text-sm font-medium transition
                                    ${isActive
                                        ? "bg-brand-50 text-brand-600"
                                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                    }`
                                }
                            >
                                <Icon size={20} />
                                {item.name}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom section */}
                <div className="border-t border-slate-200 p-4">
                    <NavLink
                        to="/"
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
                    >
                        <ArrowLeft size={18} />
                        Back to Home
                    </NavLink>

                    <div className="mt-3 px-3 text-xs text-slate-400">
                        Label Mail v2.0
                    </div>
                </div>
            </aside>
        </>
    );
}