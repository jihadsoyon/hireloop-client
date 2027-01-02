'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';
import { useRouter, useSearchParams } from 'next/navigation';

const EyeIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const EyeOffIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
);

const GithubIcon = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
);

const PartnerIcons = () => (
    <div className="flex items-center justify-center gap-6 text-slate-500">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3 22 20H2z" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6c-1-2-9-2-9 1s9 2 9 5-8 3-9 1" />
        </svg>
        <GithubIcon />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
        </svg>
    </div>
);

const SignInLink = ({ className = '', redirectTo}) => (
    <p className={`text-sm text-slate-400 ${className}`}>
        Don't have an account?{' '}
        <Link href={`/auth/signup?redirect=${redirectTo}`} className="font-semibold text-white hover:underline">
            Sign up
        </Link>
    </p>
);

const SigninPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const router = useRouter()
    const searchparams = useSearchParams();
    let redirectTo = searchparams.get("redirect") || "/"

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const { email, password } = Object.fromEntries(formData.entries())
        const { data, error } = await authClient.signIn.email({
            email: email, // required, The email address of the user.
            password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
            rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
             // An optional URL to redirect to after the user signs in. (optional)
        });
        if (data) {
            router.push(redirectTo)
        }
        // TODO: signup API call ekhane hobe
    };

    const inputClass =
        'h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-indigo-500/60';

    return (
        <div className="grid min-h-screen bg-slate-950 text-white lg:h-screen lg:grid-cols-[55%_45%] lg:overflow-hidden">
            {/* ================= LEFT: HERO (desktop only) ================= */}
            <section className="relative hidden h-screen flex-col overflow-hidden border-r border-white/5 bg-slate-950 lg:flex">
                {/* dot grid background */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
                {/* soft top-left glow */}
                <div className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-indigo-700/20 blur-3xl" />

                <div className="relative z-10 flex h-full flex-col px-12 py-10 xl:px-16">
                    <Link href="/" className="self-start">
                        <Image src="/images/logo.png" width={124} height={41} alt="HireLoop logo" priority />
                    </Link>

                    <div className="mt-12 max-w-[520px]">
                        <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight">
                            Accelerate your hiring <br /> &amp; career journey.
                        </h1>
                        <p className="mt-5 max-w-[460px] text-lg leading-relaxed text-slate-400">
                            Join the modern job marketplace that bridges top talent with fast-growing companies.
                        </p>
                    </div>

                    {/* illustration fills remaining height, never causes scroll */}
                    <div className="relative mt-6 flex min-h-0 flex-1 items-center justify-center">
                        <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/25 blur-3xl" />
                        <div className="relative h-full w-full max-h-[560px]">
                            <Image
                                src="/images/login-leftside-logo.png"
                                alt="HireLoop hiring illustration"
                                fill
                                priority
                                sizes="55vw"
                                className="relative z-10 object-contain"
                            />
                        </div>
                    </div>

                    <div className="relative z-10 text-center">
                        <p className="text-xs text-slate-400">
                            Trusted by <span className="font-semibold text-slate-200">5,000+</span> top teams &amp;{' '}
                            <span className="font-semibold text-slate-200">50,000+</span> job seekers
                        </p>
                        <div className="mt-3">
                            <PartnerIcons />
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= RIGHT: FORM ================= */}
            <section className="relative flex flex-col items-center px-6 py-8 sm:px-10 lg:h-screen lg:justify-center lg:px-12">
                {/* Mobile-only top bar */}
                <header className="mb-10 flex w-full max-w-[450px] items-center justify-between lg:hidden">
                    <Link href="/">
                        <Image src="/images/logo.png" width={96} height={32} alt="HireLoop logo" />
                    </Link>
                    <SignInLink />
                </header>

                <div className="w-full max-w-[450px]">
                    <div className="text-center">
                        <h2 className="text-[28px] font-semibold leading-tight lg:text-[32px]">
                            Signin your HireLoop account
                        </h2>
                        <p className="mt-2 text-sm text-slate-400">
                            Start discovering top jobs and accelerating your career
                        </p>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                            type="button"
                            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                        >
                            <span className="font-bold">G</span> Continue with Google
                        </button>
                        <button
                            type="button"
                            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
                        >
                            <GithubIcon /> Continue with GitHub
                        </button>
                    </div>

                    <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
                        <div className="h-px flex-1 bg-white/10" />
                        or continue with email
                        <div className="h-px flex-1 bg-white/10" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-300">
                                Email Address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-slate-300">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    className={`${inputClass} pr-10`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition-colors hover:text-white"
                                >
                                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                                </button>
                            </div>
                        </div>

                        <label className="flex cursor-pointer items-start gap-2 pt-1 text-xs text-slate-400">
                            <input
                                type="checkbox"
                                name="terms"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                                className="mt-0.5 h-3.5 w-3.5 accent-indigo-500"
                            />
                            <span>
                                I agree to the{' '}
                                <Link href="/terms" className="font-medium text-white underline underline-offset-2">Terms of Service</Link>and{' '}
                                <Link href="/privacy" className="font-medium text-white underline underline-offset-2">Privacy</Link>
                            </span>
                        </label>

                        <button
                            type="submit"
                            disabled={!agreed}
                            className="h-11 w-full rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 text-sm font-medium text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.6)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                        >
                            Sign in →
                        </button>
                    </form>

                    {/* Desktop: Sign In below form */}
                    <SignInLink className="mt-6 hidden text-center lg:block" redirectTo={redirectTo}/>
                </div>

                {/* Mobile-only bottom trusted section */}
                <div className="mt-12 text-center lg:hidden">
                    <p className="text-xs text-slate-400">
                        Trusted by <span className="font-semibold text-slate-200">5,000+</span> top teams &amp;{' '}
                        <span className="font-semibold text-slate-200">50,000+</span> job seekers
                    </p>
                    <div className="mt-3">
                        <PartnerIcons />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SigninPage;