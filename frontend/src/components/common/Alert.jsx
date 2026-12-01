import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

const variants = {
    error: {
        icon: AlertCircle,
        style: "border-red-200 bg-red-50 text-red-700"
    },
    success: {
        icon: CheckCircle2,
        style: "border-emerald-200 bg-emerald-50 text-emerald-700"
    },
    info: {
        icon: Info,
        style: "border-blue-200 bg-blue-50 text-blue-700"
    }
};

export default function Alert({
    type = "info",
    message,
    onClose
}) {
    if (!message) return null;

    const variant = variants[type];
    const Icon = variant.icon;

    return (
        <div
            role={type === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded-xl border p-4 ${variant.style}`}
        >
            <Icon size={20} className="shrink-0" />

            <p className="flex-1 text-sm">
                {message}
            </p>

            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Dismiss message"
                >
                    <X size={18} />
                </button>
            )}
        </div>
    );
}