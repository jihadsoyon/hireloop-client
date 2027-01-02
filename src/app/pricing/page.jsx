"use client";

import { useState } from "react";
import { CircleCheck } from "@gravity-ui/icons";

const plans = {
    seekers: [
        {
            name: "Free",
            id: 'seeker_free',
            price: "$0",
            period: "forever",
            features: [
                "Browse & save up to 10 jobs",
                "Apply to up to 3 jobs per month",
                "Basic profile",
                "Email alerts",
            ],
        },
        {
            name: "Pro",
            id: 'seeker_pro',
            price: "$19",
            period: "month",
            features: [
                "Apply to up to 30 jobs per month",
                "Unlimited saved jobs",
                "Application tracking",
                "Salary insights",
            ],
        },
        {
            name: "Premium",
            id: 'seeker_premium',
            price: "$39",
            period: "month",
            highlighted: true,
            features: [
                "Everything in Pro",
                "Unlimited applications",
                "Profile boost to recruiters",
                "Early access to new jobs",
                "Priority support",
            ],
        },
    ],
    recruiters: [
        {
            name: "Free",
            id: 'recruiter_free',
            price: "$0",
            period: "forever",
            features: [
                "Up to 3 active job posts",
                "Basic applicant management",
                "Standard listing visibility",
                "Great for a company's first year of hiring",
            ],
        },
        {
            name: "Growth",
            id: 'recruiter_growth',
            price: "$49",
            period: "month",
            highlighted: true,
            features: [
                "Up to 10 active job posts",
                "Applicant tracking",
                "Basic analytics",
                "Email support",
            ],
        },
        {
            name: "Enterprise",
            id: 'recruiter_enterprice',
            price: "$149",
            period: "month",
            features: [
                "Up to 50 active job posts",
                "Advanced analytics dashboard",
                "Featured job listings",
                "Team collaboration",
                "Custom branding",
                "Priority support",
            ],
        },
    ],
};

const faqs = [
    {
        q: "How do I cancel my plan?",
        a: "You can cancel anytime from your account settings. Your plan stays active until the end of the billing period.",
    },
    {
        q: "Do you offer refunds?",
        a: "Refunds are available within 7 days of your first payment if you have not used paid features.",
    },
    {
        q: "Which payment methods are accepted?",
        a: "We accept major credit and debit cards and other supported payment methods shown at checkout.",
    },
    {
        q: "Can I switch plans later?",
        a: "Yes. Upgrades take effect immediately, and downgrades apply at the start of your next billing cycle.",
    },
];

function PlanCard({ plan }) {
    return (
        <div
            className={`flex flex-col gap-6 rounded-2xl border p-6 ${plan.highlighted
                ? "border-indigo-500/40 bg-indigo-500/5"
                : "border-white/10 bg-zinc-900/60"
                }`}
        >
            <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-100">{plan.name}</h3>
                    {plan.highlighted && (
                        <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                            Popular
                        </span>
                    )}
                </div>
                <p className="flex items-baseline gap-1">
                    <span className="text-3xl font-semibold text-slate-100">{plan.price}</span>
                    <span className="text-sm text-slate-500">/{plan.period}</span>
                </p>
            </div>

            <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm text-slate-300">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-indigo-400" />
                        {feature}
                    </li>
                ))}
            </ul>

            {/* Form action/method same rakha hoyeche, Stripe checkout ar kaj korbe */}
            <form action="/api/checkout_sessions" method="POST" className="mt-auto w-full">
            <input type="hidden" name="plan_id" value={plan.id}/>
                <button
                    type="submit"
                    role="link"
                    className={`h-10 w-full cursor-pointer rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98] ${plan.highlighted
                        ? "bg-gradient-to-r from-indigo-600 to-violet-500 text-white hover:opacity-90 hover:shadow-[0_0_20px_-4px_rgba(99,102,241,0.6)]"
                        : "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-indigo-500/40 hover:bg-white/[0.06] hover:text-white"
                        }`}
                >
                    Choose {plan.name}
                </button>
            </form>
        </div>
    );
}

export default function PricingPage() {
    const [audience, setAudience] = useState("seekers");
    const current = plans[audience];

    return (
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
            {/* Header */}
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-100">
                    Simple, transparent pricing
                </h1>
                <p className="text-sm text-slate-400">
                    Choose the plan that fits your job search or your hiring needs.
                </p>
            </div>

            {/* Toggle */}
            <div className="mx-auto mt-8 flex w-fit rounded-xl border border-white/10 bg-zinc-900/60 p-1">
                {[
                    { key: "seekers", label: "For Job Seekers" },
                    { key: "recruiters", label: "For Recruiters" },
                ].map((tab) => (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => setAudience(tab.key)}
                        className={`h-9 rounded-lg px-5 text-sm cursor-pointer font-medium transition-colors ${audience === tab.key
                            ? "bg-slate-50 text-slate-950"
                            : "text-slate-400 hover:text-slate-100"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Plan cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
                {current.map((plan) => (
                    <PlanCard key={plan.name} plan={plan} />
                ))}
            </div>

            {/* FAQ */}
            <section className="mx-auto mt-20 max-w-3xl">
                <h2 className="mb-6 text-center text-2xl font-semibold text-slate-100">
                    Frequently asked questions
                </h2>
                <div className="flex flex-col gap-3">
                    {faqs.map((item) => (
                        <details
                            key={item.q}
                            className="group rounded-xl border border-white/10 bg-zinc-900/60 p-5 open:border-indigo-500/30"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-slate-100">
                                {item.q}
                                <span className="text-slate-500 transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.a}</p>
                        </details>
                    ))}
                </div>
            </section>
        </div>
    );
}