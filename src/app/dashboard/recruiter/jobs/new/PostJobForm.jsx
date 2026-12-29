"use client";

import { createJob } from "@/lib/actions/jobs";
import { toast } from "@heroui/react";
import { redirect } from "next/navigation";
import { useState } from "react";

const inputClass =
    "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const textareaClass =
    "w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const labelClass = "mb-1.5 block text-xs font-medium text-slate-300";

const jobTypes = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];

export default function PostJobForm({company}) {
    console.log(company, 'from post jobsform');
    const [jobType, setJobType] = useState("Full-time");
    // const [company] = useState({
    //     name: "Acme Corp (Auto Filled)",
    //     id: "company_123",
    //     isApproved: true,
    // })

    const handleSubmit = async(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const payload = {
            ...Object.fromEntries(formData.entries()),
            remoteAllowed: formData.has("remoteAllowed"), // true | false
            companyId: company._id,
            companyName: company.name,
            companyLogo: company.logo,
            companyWebsite: company.website,
            companyEmploye: company.employees,
            companyLocation: company.location,
            companyIndustry: company.industry,
            status: 'active',
            isPublicelyVisible: true
        };

        const res = await createJob(payload);
        if(res.insertedId){
            toast.success("Job posted successfully");
            e.target.reset();
            redirect('/dashboard/recruiter/jobs')
        }

        console.log("final data from job form", payload);
    };

    return (
        <div className="w-full p-6">
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-500">Manage Jobs › Create New Listing</p>
                    <h1 className="mt-1 text-2xl font-semibold text-slate-100">Post a New Job</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Fill in the position specifications to attract qualified talent.
                    </p>
                </div>

                <button
                    type="submit"
                    form="job-form"
                    className="h-10 shrink-0 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-5 text-sm font-medium text-white"
                >
                    Publish Job →
                </button>
            </div>

            <form id="job-form" className="flex flex-col gap-6" onSubmit={handleSubmit}>
                {/* Job Type value form e pathanor jonno hidden input */}
                <input type="hidden" name="jobType" value={jobType} />

                {/* 1. Basic Information */}
                <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
                    <h2 className="mb-5 text-base font-semibold text-slate-100">1. Basic Information</h2>

                    <div className="flex flex-col gap-5">
                        <div>
                            <label htmlFor="jobTitle" className={labelClass}>Job Title *</label>
                            <input
                                id="jobTitle"
                                name="jobTitle"
                                required
                                type="text"
                                placeholder="e.g. Frontend Developer"
                                className={inputClass}
                            />
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="companyName" className={labelClass}>Company Name *</label>
                                <input
                                    id="companyName"
                                    name="companyName"
                                    required
                                    type="text"
                                    placeholder="Your company"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="category" className={labelClass}>Job Category *</label>
                                <select id="category" name="category" required defaultValue="" className={inputClass}>
                                    <option value="" disabled>
                                        Select a category
                                    </option>
                                    <option>Engineering & Tech</option>
                                    <option>Design</option>
                                    <option>Marketing</option>
                                    <option>Sales</option>
                                    <option>Finance</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <p className={labelClass}>Job Type *</p>
                            <div className="flex flex-wrap gap-2">
                                {jobTypes.map((type) => {
                                    const isSelected = jobType === type;
                                    return (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setJobType(type)}
                                            aria-pressed={isSelected}
                                            className={`h-10 rounded-lg border px-5 text-sm transition-colors ${isSelected
                                                ? "border-indigo-500/60 bg-indigo-500/10 text-slate-100"
                                                : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200"
                                                }`}
                                        >
                                            {type}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. Location, Compensation & Timeline */}
                <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
                    <h2 className="mb-5 text-base font-semibold text-slate-100">
                        2. Location, Compensation & Timeline
                    </h2>

                    <div className="flex flex-col gap-5">
                        <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4">
                            <div>
                                <p className="text-sm font-medium text-slate-100">Remote Work Allowed</p>
                                <p className="text-xs text-slate-400">Enable worldwide candidate applications</p>
                            </div>
                            <input name="remoteAllowed" type="checkbox" className="size-4 accent-indigo-500" />
                        </label>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label htmlFor="location" className={labelClass}>Job Location *</label>
                                <input
                                    id="location"
                                    name="location"
                                    required
                                    type="text"
                                    placeholder="e.g. New York, USA"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="deadline" className={labelClass}>Application Deadline *</label>
                                <input
                                    id="deadline"
                                    name="deadline"
                                    required
                                    type="date"
                                    className={`${inputClass} [color-scheme:dark]`}
                                />
                            </div>
                        </div>

                        <div className="grid gap-5 md:grid-cols-3">
                            <div>
                                <label htmlFor="minSalary" className={labelClass}>Min Salary / Rate</label>
                                <input id="minSalary" name="minSalary" type="number" placeholder="0" className={inputClass} />
                            </div>

                            <div>
                                <label htmlFor="maxSalary" className={labelClass}>Max Salary / Rate</label>
                                <input id="maxSalary" name="maxSalary" type="number" placeholder="0" className={inputClass} />
                            </div>

                            <div>
                                <label htmlFor="frequency" className={labelClass}>Frequency</label>
                                <select id="frequency" name="frequency" defaultValue="per hour" className={inputClass}>
                                    <option>per hour</option>
                                    <option>per day</option>
                                    <option>per week</option>
                                    <option>per month</option>
                                    <option>per year</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Responsibilities & Requirements */}
                <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
                    <h2 className="mb-5 text-base font-semibold text-slate-100">
                        3. Responsibilities & Requirements
                    </h2>

                    <div className="flex flex-col gap-5">
                        <div>
                            <label htmlFor="responsibilities" className={labelClass}>Key Responsibilities *</label>
                            <textarea
                                id="responsibilities"
                                name="responsibilities"
                                required
                                rows={4}
                                placeholder="Describe the day-to-day responsibilities..."
                                className={textareaClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="requirements" className={labelClass}>Qualifications & Requirements *</label>
                            <textarea
                                id="requirements"
                                name="requirements"
                                required
                                rows={4}
                                placeholder="List the skills and experience needed..."
                                className={textareaClass}
                            />
                        </div>

                        <div>
                            <label htmlFor="benefits" className={labelClass}>Benefits</label>
                            <textarea
                                id="benefits"
                                name="benefits"
                                rows={3}
                                placeholder="Health insurance, flexible hours..."
                                className={textareaClass}
                            />
                        </div>
                    </div>
                </section>

                {/* Bottom buttons */}
                <div className="flex justify-end gap-3">
                    <button type="button" className="h-10 rounded-lg border border-white/10 px-5 text-sm text-slate-200">
                        Save as Draft
                    </button>
                    <button
                        type="submit"
                        className="h-10 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-5 text-sm font-medium text-white"
                    >
                        Publish Job →
                    </button>
                </div>
            </form>
        </div>
    );
}