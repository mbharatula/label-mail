import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Mail,
    Tags,
    SlidersHorizontal,
    AlertTriangle,
    Play,
    ArrowRight,
    Inbox,
    ShieldCheck,
    CheckCircle2
} from "lucide-react";

import { getRules, processEmails } from "../services/api";

import StatCard from "../components/common/StatCard";
import Alert from "../components/common/Alert";
import Button from "../components/common/Button";

export default function Dashboard() {
    const [ruleCount, setRuleCount] = useState(null);
    const [limit, setLimit] = useState("50");

    const [processing, setProcessing] = useState(false);
    const [stats, setStats] = useState(null);

    const [ruleError, setRuleError] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // Load rule count

    useEffect(() => {
        let active = true;

        async function loadRules() {
            try {
                const rules = await getRules();

                if (active) {
                    setRuleCount(rules.length);
                }
            } catch (err) {
                if (active) {
                    setRuleError(err.message);
                }
            }
        }

        loadRules();

        return () => {
            active = false;
        };
    }, []);


    // Process emails

    async function handleProcess(event) {
        event.preventDefault();

        if (processing) return;

        setError("");
        setSuccess("");

        const emailLimit = Number(limit);

        if (!Number.isInteger(emailLimit) || emailLimit <= 0) {
            setError("Please enter a valid positive integer.");
            return;
        }

        setProcessing(true);
        setStats(null);

        try {
            const result = await processEmails(emailLimit);

            setStats(result);

            setSuccess(
                result.failed > 0
                    ? "Processing completed with some failures."
                    : "Email processing completed successfully."
            );

        } catch (err) {
            setError(err.message || "Email processing failed.");
        } finally {
            setProcessing(false);
        }
    }


    return (
        <div className="space-y-6">

            {/* Page introduction */}

            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                        Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage your inbox and monitor email classification.
                    </p>
                </div>

                <Link
                    to="/rules"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                    <SlidersHorizontal size={17} />
                    Manage Rules
                </Link>

            </div>


            {/* Alerts */}

            <Alert
                type="error"
                message={ruleError}
                onClose={() => setRuleError("")}
            />

            <Alert
                type="error"
                message={error}
                onClose={() => setError("")}
            />

            <Alert
                type={stats?.failed > 0 ? "info" : "success"}
                message={success}
                onClose={() => setSuccess("")}
            />


            {/* Statistics */}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                    title="Configured Rules"
                    value={ruleCount ?? "—"}
                    icon={SlidersHorizontal}
                    description="Available classification rules"
                />

                <StatCard
                    title="Emails Processed"
                    value={stats?.processed ?? "—"}
                    icon={Mail}
                    color="bg-blue-50 text-blue-600"
                    description="Latest processing run"
                />

                <StatCard
                    title="Emails Matched"
                    value={stats?.matched ?? "—"}
                    icon={Tags}
                    color="bg-emerald-50 text-emerald-600"
                    description="Matched classification rules"
                />

                <StatCard
                    title="Failed"
                    value={stats?.failed ?? "—"}
                    icon={AlertTriangle}
                    color="bg-red-50 text-red-600"
                    description="Latest processing run"
                />

            </div>


            <div className="grid items-start gap-6 xl:grid-cols-3">

                {/* Email processing */}

                <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">

                    <div className="mb-6 flex items-center gap-3">

                        <div className="rounded-xl bg-brand-50 p-3 text-brand-600">
                            <Inbox size={24} />
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-slate-900">
                                Process Emails
                            </h3>

                            <p className="text-sm text-slate-500">
                                Apply your classification rules to Gmail messages.
                            </p>
                        </div>

                    </div>

                    <form onSubmit={handleProcess} className="space-y-5">

                        <div>
                            <label
                                htmlFor="email-limit"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Number of emails
                            </label>

                            <input
                                id="email-limit"
                                type="number"
                                min="1"
                                step="1"
                                required
                                value={limit}
                                disabled={processing}
                                onChange={(event) => setLimit(event.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-100"
                            />

                            <p className="mt-2 text-xs text-slate-500">
                                Maximum number of emails to retrieve and evaluate.
                            </p>
                        </div>


                        <div className="flex flex-wrap gap-2">

                            {[10, 50, 100, 250].map((count) => (
                                <button
                                    key={count}
                                    type="button"
                                    disabled={processing}
                                    onClick={() => setLimit(String(count))}
                                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition
                                        ${Number(limit) === count
                                            ? "border-brand-200 bg-brand-50 text-brand-600"
                                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                                        }`}
                                >
                                    {count}
                                </button>
                            ))}

                        </div>


                        {ruleCount === 0 && (
                            <Alert
                                type="info"
                                message="Create at least one classification rule before processing emails."
                            />
                        )}


                        <Button
                            type="submit"
                            loading={processing}
                            disabled={ruleCount === null || ruleCount === 0}
                            className="w-full sm:w-auto"
                        >
                            {!processing && <Play size={17} />}

                            {processing
                                ? "Processing Emails..."
                                : "Process Emails"}
                        </Button>

                    </form>


                    {processing && (
                        <div className="mt-6 rounded-lg border border-brand-100 bg-brand-50 p-4">

                            <div className="mb-3 flex items-center justify-between">
                                <p className="text-sm font-medium text-brand-700">
                                    Processing your emails...
                                </p>
                            </div>

                            <div
                                role="progressbar"
                                aria-label="Processing emails"
                                className="h-2 overflow-hidden rounded-full bg-brand-100"
                            >
                                <div className="h-full w-full animate-pulse rounded-full bg-brand-500" />
                            </div>

                            <p className="mt-3 text-xs text-brand-700">
                                This may take some time. Please keep this page open.
                            </p>

                        </div>
                    )}

                </section>


                {/* Quick actions */}

                <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h3 className="mb-5 text-lg font-semibold">
                        Quick Actions
                    </h3>

                    <div className="space-y-3">

                        <Link
                            to="/rules"
                            className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-brand-200 hover:bg-brand-50"
                        >
                            <SlidersHorizontal
                                size={21}
                                className="text-brand-600"
                            />

                            <div className="flex-1">
                                <p className="text-sm font-semibold">
                                    Manage Rules
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Create and edit classification rules
                                </p>
                            </div>

                            <ArrowRight size={16} className="text-slate-400" />
                        </Link>


                        <Link
                            to="/account"
                            className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 transition hover:border-brand-200 hover:bg-brand-50"
                        >
                            <Mail size={21} className="text-brand-600" />

                            <div className="flex-1">
                                <p className="text-sm font-semibold">
                                    Email Account
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    View account information
                                </p>
                            </div>

                            <ArrowRight size={16} className="text-slate-400" />
                        </Link>

                    </div>


                    <div className="mt-6 flex items-start gap-3 rounded-lg bg-slate-50 p-4">

                        <ShieldCheck
                            size={21}
                            className="shrink-0 text-brand-600"
                        />

                        <p className="text-xs leading-relaxed text-slate-500">
                            Label Mail evaluates email metadata against
                            your rules without intentionally retrieving
                            email bodies.
                        </p>

                    </div>

                </section>

            </div>


            {/* Latest processing result */}

            {stats && (
                <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-5 flex items-center gap-2">

                        <CheckCircle2
                            size={22}
                            className="text-brand-600"
                        />

                        <h3 className="text-lg font-semibold">
                            Latest Processing Summary
                        </h3>

                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                        {[
                            ["Total Retrieved", stats.total],
                            ["Processed", stats.processed],
                            ["Matched", stats.matched],
                            ["Failed", stats.failed]
                        ].map(([label, value]) => (
                            <div
                                key={label}
                                className="rounded-lg bg-slate-50 p-4"
                            >
                                <p className="text-sm text-slate-500">
                                    {label}
                                </p>

                                <p className="mt-2 text-2xl font-bold">
                                    {value ?? "—"}
                                </p>
                            </div>
                        ))}

                    </div>

                </section>
            )}

        </div>
    );
}