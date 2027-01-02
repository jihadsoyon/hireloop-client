"use client";

import { createApplication } from "@/lib/actions/application";
import Link from "next/link";
import { redirect } from "next/navigation";

const inputClass =
    "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const textareaClass =
    "w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const labelClass = "mb-1.5 block text-xs font-medium text-slate-300";

const experienceOptions = ["0-1 years", "1-3 years", "3-5 years", "5-10 years", "10+ years"];
const availabilityOptions = ["Immediately", "2 weeks", "1 month", "More than 1 month"];
const workModeOptions = ["Remote", "Onsite", "Hybrid"];

function Section({ title, children }) {
    return (
        <section className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
            <h2 className="text-base font-semibold text-slate-100">{title}</h2>
            {children}
        </section>
    );
}

export default function JobApplyForm({ job, applicant }) {
    console.log(job, 'application page');
    const isClosed = job.deadline && new Date(job.deadline) < new Date();

    const handleSubmit = async(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const payload = {
            ...Object.fromEntries(formData.entries()),
            companyName: job?.companyName,
            jobTitle: job?.jobTitle,
            jobId: job._id,
            applicantId: applicant?.id,
        };
        console.log("job application data", payload);

        const res = await createApplication(payload);

        if (res.insertedId) {
           
            e.target.reset();
            redirect('/')
        }
    };

    if (!applicant) {
        return (
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-6 py-24 text-center">
                <h1 className="text-2xl font-semibold text-slate-100">Sign in to apply</h1>
                <p className="text-sm text-slate-400">You need an account to apply for this job.</p>
                <Link
                    href="/auth/signin"
                    className="h-10 rounded-lg bg-slate-50 px-5 text-sm font-medium leading-10 text-slate-950"
                >
                    Sign In
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-6 py-10">
            <Link href={`/jobs/${job._id}`} className="text-sm text-slate-400 transition-colors hover:text-slate-100">
                ← Back to job
            </Link>

            <div className="mt-4 mb-8">
                <h1 className="text-2xl font-semibold text-slate-100">Apply for {job.jobTitle}</h1>
                <p className="mt-1 text-sm text-slate-400">
                    {job.companyName} · {job.location}
                </p>
            </div>

            {isClosed && (
                <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                    The application deadline for this job has passed.
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    {/* 1. Personal info */}
                    <Section title="1. Personal Information">
                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="fullName" className={labelClass}>Full Name *</label>
                                <input
                                    id="fullName"
                                    name="fullName"
                                    required
                                    defaultValue={applicant.name}
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className={labelClass}>Email Address *</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    readOnly
                                    defaultValue={applicant.email}
                                    className={`${inputClass} opacity-70`}
                                />
                            </div>
                            <div>
                                <label htmlFor="phone" className={labelClass}>Phone Number *</label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    placeholder="+880 1XXX-XXXXXX"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="location" className={labelClass}>Current Location *</label>
                                <input
                                    id="location"
                                    name="location"
                                    required
                                    placeholder="City, Country"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </Section>

                    {/* 2. Professional info */}
                    <Section title="2. Professional Information">
                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="currentRole" className={labelClass}>Current Job Title</label>
                                <input
                                    id="currentRole"
                                    name="currentRole"
                                    placeholder="e.g. Frontend Developer"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="experience" className={labelClass}>Years of Experience *</label>
                                <select id="experience" name="experience" required defaultValue="" className={inputClass}>
                                    <option value="" disabled>
                                        Select experience
                                    </option>
                                    {experienceOptions.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="linkedin" className={labelClass}>LinkedIn URL</label>
                                <input
                                    id="linkedin"
                                    name="linkedin"
                                    type="url"
                                    placeholder="https://linkedin.com/in/..."
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="portfolio" className={labelClass}>Portfolio / GitHub URL</label>
                                <input
                                    id="portfolio"
                                    name="portfolio"
                                    type="url"
                                    placeholder="https://..."
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    </Section>

                    {/* 3. Application details */}
                    <Section title="3. Application Details">
                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="expectedSalary" className={labelClass}>Expected Salary</label>
                                <input
                                    id="expectedSalary"
                                    name="expectedSalary"
                                    type="number"
                                    placeholder="e.g. 60"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="availability" className={labelClass}>Availability *</label>
                                <select id="availability" name="availability" required defaultValue="" className={inputClass}>
                                    <option value="" disabled>
                                        Select availability
                                    </option>
                                    {availabilityOptions.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="workMode" className={labelClass}>Preferred Work Mode *</label>
                                <select id="workMode" name="workMode" required defaultValue="" className={inputClass}>
                                    <option value="" disabled>
                                        Select work mode
                                    </option>
                                    {workModeOptions.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="resume" className={labelClass}>Resume (PDF) *</label>
                                <input
                                    id="resume"
                                    name="resume"
                                    type="file"
                                    required
                                    accept="application/pdf"
                                    className="block h-11 w-full cursor-pointer rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-3 pt-2.5 text-sm text-slate-400 file:mr-3 file:rounded-md file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-slate-200"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="coverLetter" className={labelClass}>Cover Letter</label>
                            <textarea
                                id="coverLetter"
                                name="coverLetter"
                                rows={6}
                                placeholder="Tell the recruiter why you are a good fit for this role..."
                                className={textareaClass}
                            />
                        </div>
                    </Section>

                    {/* Consent + submit */}
                    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
                        <label className="flex items-start gap-2.5 text-xs text-slate-400">
                            <input name="consent" type="checkbox" required className="mt-0.5 size-4 accent-indigo-500" />
                            <span>
                                I confirm that the information I provided is accurate and I agree to the{" "}
                                <span className="text-white underline underline-offset-2">Terms of Service</span> and{" "}
                                <span className="text-white underline underline-offset-2">Privacy Policy</span>.
                            </span>
                        </label>

                        <div className="flex justify-end gap-3">
                            <Link
                                href={`/jobs/${job._id}`}
                                className="inline-flex h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-5 text-sm text-slate-200 transition-colors hover:text-white"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={isClosed}
                                className="h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-6 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Submit Application
                            </button>
                        </div>
                    </div>
                </form>

                {/* Right: job summary */}
                <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
                    <p className="text-xs text-slate-500">Applying for</p>
                    <h2 className="mt-1 text-base font-semibold text-slate-100">{job.jobTitle}</h2>
                    <p className="text-sm text-slate-400">{job.companyName}</p>

                    <dl className="mt-6 flex flex-col gap-4 text-sm">
                        <div className="flex justify-between gap-4">
                            <dt className="text-slate-500">Job type</dt>
                            <dd className="text-slate-200">{job.jobType}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                            <dt className="text-slate-500">Location</dt>
                            <dd className="text-right text-slate-200">{job.location}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                            <dt className="text-slate-500">Deadline</dt>
                            <dd className="text-slate-200">{job.deadline}</dd>
                        </div>
                    </dl>

                    <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <p className="text-xs text-slate-500">Applying as</p>
                        <p className="mt-1 text-sm font-medium text-slate-100">{applicant.name}</p>
                        <p className="text-xs text-slate-400">{applicant.email}</p>
                    </div>
                </aside>
            </div>
        </div>
    );
}