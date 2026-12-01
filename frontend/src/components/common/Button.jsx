import { LoaderCircle } from "lucide-react";

const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700",
    secondary: "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700"
};

export default function Button({
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    className = "",
    type = "button",
    ...props
}) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || loading}
            className={`inline-flex items-center justify-center gap-2 rounded-lg
                px-4 py-2.5 text-sm font-semibold transition
                disabled:opacity-50
                ${variants[variant]} ${className}`}
        >
            {loading && (
                <LoaderCircle size={18} className="animate-spin" />
            )}

            {children}
        </button>
    );
}