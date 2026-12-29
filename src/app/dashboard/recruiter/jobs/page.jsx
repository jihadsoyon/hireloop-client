import Link from "next/link";
import { getCompanyJobs } from "@/lib/api/jobs";
import { Plus } from "@gravity-ui/icons";
import { Eye, Pencil, TrashBin } from "@gravity-ui/icons";
import { getLoggedinRecruiterCompany } from "@/lib/api/companies";

const statusStyles = {
    active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    expired: "border-red-500/20 bg-red-500/10 text-red-400",
    closed: "border-white/10 bg-white/5 text-slate-400",
};

const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (isNaN(date)) return value;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const formatSalary = ({ minSalary, maxSalary, frequency }) => {
    if (!minSalary && !maxSalary) return "—";
    return `€${minSalary || 0} – €${maxSalary || 0} / ${frequency || ""}`.trim();
};

const RecruiterJobs = async () => {
    const company = await getLoggedinRecruiterCompany()
    const jobs = await getCompanyJobs(company?._id);
    const jobList = Array.isArray(jobs) ? jobs : [];

    return (
        <div className="w-full p-6">
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs text-slate-500">Manage Jobs › Job Listings & Postings</p>
                    <h1 className="mt-1 text-2xl font-semibold text-slate-100">Manage Job Posts</h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Review live listings, monitor applicants, and update job details across your organization.
                    </p>
                </div>

                <Link
                    href="/dashboard/recruiter/jobs/new"
                    className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-5 text-sm font-medium text-white"
                >
                    <Plus className="size-4" />
                    New Job Post
                </Link>
            </div>

            {/* Table */}
            <section className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[960px] border-collapse text-left">
                        <thead>
                            <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-500">
                                <th className="px-5 py-3 font-medium">Job Title & Dept</th>
                                <th className="px-5 py-3 font-medium">Company & Location</th>
                                <th className="px-5 py-3 font-medium">Type</th>
                                <th className="px-5 py-3 font-medium">Compensation</th>
                                <th className="px-5 py-3 font-medium">Applicants</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium">Deadline</th>
                                <th className="px-5 py-3 text-right font-medium">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {jobList.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="px-5 py-10 text-center text-sm text-slate-500">
                                        No job posts yet.
                                    </td>
                                </tr>
                            )}

                            {jobList.map((job) => (
                                <tr
                                    key={job._id}
                                    className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.02]"
                                >
                                    {/* Title & category */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm font-medium text-slate-100">{job.jobTitle}</p>
                                        <p className="mt-0.5 text-xs text-indigo-300">{job.category}</p>
                                    </td>

                                    {/* Company & location */}
                                    <td className="px-5 py-4">
                                        <p className="text-sm text-slate-200">{job.companyName}</p>
                                        <p className="mt-0.5 text-xs text-slate-400">
                                            {job.location}
                                            {job.remoteAllowed && (
                                                <span className="ml-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-2 py-px text-[10px] text-sky-300">
                                                    Remote OK
                                                </span>
                                            )}
                                        </p>
                                    </td>

                                    {/* Type */}
                                    <td className="px-5 py-4">
                                        <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                                            {job.jobType}
                                        </span>
                                    </td>

                                    {/* Compensation */}
                                    <td className="px-5 py-4 text-sm text-slate-300">{formatSalary(job)}</td>

                                    {/* Applicants (placeholder) */}
                                    <td className="px-5 py-4 text-sm text-slate-500">—</td>

                                    {/* Status */}
                                    <td className="px-5 py-4">
                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[job.status] ?? "border-white/10 bg-white/5 text-slate-300"
                                                }`}
                                        >
                                            <span className="size-1.5 rounded-full bg-current" />
                                            {job.status}
                                        </span>
                                    </td>

                                    {/* Deadline */}
                                    <td className="px-5 py-4 text-sm text-slate-300">{formatDate(job.deadline)}</td>

                                    {/* Actions */}
                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <button
                                                type="button"
                                                aria-label="View job"
                                                title="View"
                                                className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
                                            >
                                                <Eye className="size-4" />
                                            </button>

                                            <button
                                                type="button"
                                                aria-label="Update job"
                                                title="Update"
                                                className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-white"
                                            >
                                                <Pencil className="size-4" />
                                            </button>

                                            <button
                                                type="button"
                                                aria-label="Delete job"
                                                title="Delete"
                                                className="flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                                            >
                                                <TrashBin className="size-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
};

export default RecruiterJobs;