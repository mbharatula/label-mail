
import { Link } from "react-router-dom";

import {
    ArrowRight,
    ShieldCheck,
    SlidersHorizontal,
    Tags,
    Zap,
    Mail,
    Inbox,
    Briefcase,
    ShoppingBag,
    Code2,
    GraduationCap,
    CheckCircle2
} from "lucide-react";


const sampleEmails = [
    {
        sender: "LinkedIn",
        subject: "New job opportunities for you",
        label: "Job Alerts",
        icon: Briefcase,
        color: "bg-indigo-100 text-indigo-700"
    },
    {
        sender: "Amazon",
        subject: "Your order has been shipped",
        label: "Shopping",
        icon: ShoppingBag,
        color: "bg-amber-100 text-amber-700"
    },
    {
        sender: "GitHub",
        subject: "Repository activity notification",
        label: "Development",
        icon: Code2,
        color: "bg-emerald-100 text-emerald-700"
    },
    {
        sender: "University",
        subject: "Academic registration update",
        label: "Academics",
        icon: GraduationCap,
        color: "bg-purple-100 text-purple-700"
    }
];


const features = [
    {
        icon: SlidersHorizontal,
        title: "Custom Rules",
        description:
            "Create powerful classification rules using sender, subject and multiple matching conditions."
    },
    {
        icon: Tags,
        title: "Smart Labeling",
        description:
            "Automatically apply Gmail labels to matching emails based on your own rules."
    },
    {
        icon: ShieldCheck,
        title: "Privacy First",
        description:
            "Classify emails using metadata without intentionally retrieving email bodies."
    },
    {
        icon: Zap,
        title: "C++ Rule Engine",
        description:
            "A dedicated C++ engine evaluates your classification rules independently."
    },
    {
        icon: Inbox,
        title: "Batch Processing",
        description:
            "Organize multiple emails in a single operation and review processing statistics."
    },
    {
        icon: Mail,
        title: "Complete Control",
        description:
            "Create, edit and delete your rules whenever you want. Your inbox, your decisions."
    }
];


const steps = [
    {
        number: "01",
        title: "Connect Gmail",
        description:
            "Authorize Label Mail to access your Gmail account using Google OAuth."
    },
    {
        number: "02",
        title: "Create Your Rules",
        description:
            "Define matching conditions and choose labels for different categories of emails."
    },
    {
        number: "03",
        title: "Organize Your Inbox",
        description:
            "Start processing and let Label Mail categorize matching emails."
    }
];


function InboxPreview() {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">

            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-4">

                <div className="flex items-center gap-2">
                    <Inbox size={20} className="text-brand-600" />

                    <span className="font-semibold">
                        Inbox
                    </span>
                </div>

                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                    Organized
                </span>

            </div>

            <div className="divide-y divide-slate-100">

                {sampleEmails.map((email) => {
                    const Icon = email.icon;

                    return (
                        <div
                            key={email.sender}
                            className="flex items-center gap-3 px-4 py-5 transition hover:bg-slate-50 sm:px-5"
                        >

                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${email.color}`}>
                                <Icon size={19} />
                            </div>

                            <div className="min-w-0 flex-1">

                                <p className="text-sm font-semibold text-slate-900">
                                    {email.sender}
                                </p>

                                <p className="truncate text-xs text-slate-500 sm:text-sm">
                                    {email.subject}
                                </p>

                            </div>

                            <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium sm:text-xs ${email.color}`}>
                                {email.label}
                            </span>

                        </div>
                    );
                })}

            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3">

                <div className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                    <CheckCircle2 size={15} />
                    All sample emails categorized
                </div>

                <span className="text-xs text-slate-400">
                    Preview
                </span>

            </div>

        </div>
    );
}


function HeroSection() {
    return (
        <section className="overflow-hidden bg-linear-to-b from-brand-50/60 to-white">

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">

                <div>

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">

                        <ShieldCheck size={16} />

                        Privacy-first email organization

                    </div>

                    <h1 className="text-5xl leading-tight font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">

                        Your inbox.

                        <span className="block text-brand-600">
                            Your rules.
                        </span>

                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">

                        Take control of your inbox with customizable
                        email classification rules. Organize your emails,
                        reduce clutter and focus on what matters.

                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">

                        <Link
                            to="/login"
                            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-brand-700"
                        >
                            Get Started
                            <ArrowRight size={19} />
                        </Link>

                        <a
                            href="#how-it-works"
                            className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            How it works
                        </a>

                    </div>

                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">

                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-emerald-600" />
                            Customizable rules
                        </span>

                        <span className="flex items-center gap-2">
                            <CheckCircle2 size={16} className="text-emerald-600" />
                            Metadata-based classification
                        </span>

                    </div>

                </div>

                <InboxPreview />

            </div>

        </section>
    );
}


function FeaturesSection() {
    return (
        <section
            id="features"
            className="border-t border-slate-100 bg-white py-20"
        >

            <div className="mx-auto max-w-7xl px-6">

                <div className="mx-auto mb-12 max-w-2xl text-center">

                    <p className="mb-3 text-sm font-semibold tracking-widest text-brand-600 uppercase">
                        Features
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Everything you need to stay organized.
                    </h2>

                    <p className="mt-4 text-slate-600">
                        Powerful email organization without unnecessary complexity.
                    </p>

                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-100 hover:shadow-lg"
                            >

                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                    <Icon size={24} />
                                </div>

                                <h3 className="mb-3 text-lg font-semibold text-slate-900">
                                    {feature.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-slate-600">
                                    {feature.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}


function HowItWorksSection() {
    return (
        <section
            id="how-it-works"
            className="scroll-mt-20 border-y border-slate-200 bg-slate-50 py-20"
        >

            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-12 text-center">

                    <p className="mb-3 text-sm font-semibold tracking-widest text-brand-600 uppercase">
                        How it works
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Three steps to a cleaner inbox.
                    </h2>

                </div>

                <div className="grid gap-8 md:grid-cols-3">

                    {steps.map((step) => (
                        <div
                            key={step.number}
                            className="rounded-2xl border border-slate-200 bg-white p-8"
                        >

                            <span className="text-4xl font-bold text-brand-100">
                                {step.number}
                            </span>

                            <h3 className="mt-4 text-xl font-semibold">
                                {step.title}
                            </h3>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                {step.description}
                            </p>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}


function PrivacySection() {
    return (
        <section className="bg-white py-20">

            <div className="mx-auto max-w-5xl px-6">

                <div className="flex flex-col items-start gap-8 rounded-3xl border border-brand-100 bg-brand-50/60 p-8 md:flex-row md:p-12">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                        <ShieldCheck size={34} />
                    </div>

                    <div>

                        <h2 className="text-3xl font-bold tracking-tight">
                            Your privacy matters.
                        </h2>

                        <p className="mt-4 leading-relaxed text-slate-600">

                            Label Mail is designed to classify emails
                            using metadata rather than email bodies.
                            You define the rules, and our engine evaluates
                            them to organize your inbox.

                        </p>

                        <Link
                            to="/privacy"
                            className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
                        >
                            Learn about our privacy approach
                            <ArrowRight size={17} />
                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
}


function CTASection() {
    return (
        <section className="bg-brand-600 px-6 py-16 text-center text-white">

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Make your inbox work for you.
            </h2>

            <p className="mt-4 text-lg text-brand-100">
                Less clutter. More control.
            </p>

            <Link
                to="/login"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-brand-700 transition hover:bg-brand-50"
            >
                Get Started
                <ArrowRight size={19} />
            </Link>

        </section>
    );
}


export default function Landing() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <HowItWorksSection />
            <PrivacySection />
            <CTASection />
        </>
    );
}
