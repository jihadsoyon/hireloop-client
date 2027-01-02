import Link from "next/link";
import { redirect } from "next/navigation";
import { CircleCheck } from "@gravity-ui/icons";
import { stripe } from "@/lib/stripe";

export default async function SuccessPage({ searchParams }) {
    const { session_id } = await searchParams;

    if (!session_id) {
        throw new Error("Please provide a valid session_id (`cs_test_...`)");
    }

    const { status, customer_details } = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["line_items", "payment_intent"],
    });

    if (status === "open") {
        return redirect("/");
    }

    if (status === "complete") {
        return (
            <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-6 py-16">
                {/* Soft background glow */}
                <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

                <section
                    id="success"
                    className="relative z-10 flex w-full max-w-xl flex-col items-center gap-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-10 text-center backdrop-blur-xl"
                >
                    {/* Icon */}
                    <div className="flex size-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                        <CircleCheck className="size-8 text-emerald-400" />
                    </div>

                    {/* Heading */}
                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-medium uppercase tracking-widest text-indigo-300">
                            Payment successful
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-slate-100">
                            Welcome aboard!
                        </h1>
                        <p className="text-sm leading-relaxed text-slate-400">
                            Thanks for your purchase. Payment received for{" "}
                            <span className="font-medium text-slate-200">{customer_details?.email}</span>.
                        </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-white/10" />

                    {/* Actions */}
                    <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                        <Link
                            href="/dashboard"
                            className="inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-6 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_20px_-4px_rgba(99,102,241,0.6)]"
                        >
                            Go to dashboard
                        </Link>
                        <Link
                            href="/jobs"
                            className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                        >
                            Browse jobs
                        </Link>
                    </div>

                    {/* Support */}
                    <p className="text-xs text-slate-500">
                        Questions? Email{" "}
                        <a
                            href="mailto:orders@example.com"
                            className="text-slate-300 underline underline-offset-2 transition-colors hover:text-white"
                        >
                            orders@example.com
                        </a>
                    </p>
                </section>
            </div>
        );
    }
}