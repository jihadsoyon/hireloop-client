import JobCard from "@/components/jobs/JobCard";
import { getJobs } from "@/lib/api/jobs";
import { Magnifier } from "@gravity-ui/icons";

const jobTypes = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];

export default async function JobsPage() {
  const jobs = await getJobs();
  const jobList = Array.isArray(jobs) ? jobs : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-100">Browse Jobs</h1>
        <p className="mt-1 text-sm text-slate-400">Find your next career move across our network.</p>
      </div>

      {/* Search bar */}
      <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-3 sm:flex-row">
        <div className="relative flex-1">
          <Magnifier className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Job title, keywords..."
            className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] pl-10 pr-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60"
          />
        </div>
        <button
          type="button"
          className="h-11 rounded-lg bg-slate-50 px-6 text-sm font-medium text-slate-950 transition-colors hover:bg-white"
        >
          Search Jobs
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Filters */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <h2 className="text-sm font-semibold text-slate-100">Filters</h2>

          <p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">Job Type</p>
          <div className="mt-3 flex flex-col gap-3">
            {jobTypes.map((type) => (
              <label key={type} className="flex items-center gap-2.5 text-sm text-slate-300">
                <input type="checkbox" className="size-4 accent-indigo-500" />
                {type}
              </label>
            ))}
          </div>
        </aside>

        {/* Job list */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Found <span className="font-semibold text-slate-100">{jobList.length}</span> jobs
            </p>
            <select className="h-9 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-300 outline-none">
              <option>Most Recent</option>
              <option>Highest Salary</option>
            </select>
          </div>

          {jobList.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-10 text-center text-sm text-slate-500">
              No jobs found.
            </div>
          )}

          {jobList.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </section>
      </div>
    </div>
  );
}