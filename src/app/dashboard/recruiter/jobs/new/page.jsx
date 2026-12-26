"use client"

const inputClass =
  "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const labelClass = "mb-1.5 block text-xs font-medium text-slate-300";

const jobTypes = ["Full-time", "Part-time", "Remote", "Contract", "Internship"];

export default function NewJobPage() {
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

      <form id="job-form" className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
        {/* 1. Basic Information */}
        <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
          <h2 className="mb-5 text-base font-semibold text-slate-100">1. Basic Information</h2>

          <div className="flex flex-col gap-5">
            <div>
              <label className={labelClass}>Job Title *</label>
              <input required type="text" placeholder="e.g. Frontend Developer" className={inputClass} />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Company Name *</label>
                <input required type="text" placeholder="Your company" className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Job Category *</label>
                <select required defaultValue="" className={inputClass}>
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
              <label className={labelClass}>Job Type *</label>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map((type, i) => (
                  <button
                    key={type}
                    type="button"
                    className={`h-10 rounded-lg border px-5 text-sm ${
                      i === 0
                        ? "border-indigo-500/60 bg-indigo-500/10 text-slate-100"
                        : "border-white/10 bg-white/[0.02] text-slate-400"
                    }`}
                  >
                    {type}
                  </button>
                ))}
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
              <input type="checkbox" className="size-4 accent-indigo-500" />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Job Location *</label>
                <input required type="text" placeholder="e.g. New York, USA" className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Application Deadline *</label>
                <input required type="date" className={`${inputClass} [color-scheme:dark]`} />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className={labelClass}>Min Salary / Rate</label>
                <input type="number" placeholder="0" className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Max Salary / Rate</label>
                <input type="number" placeholder="0" className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Frequency</label>
                <select defaultValue="per hour" className={inputClass}>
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
              <label className={labelClass}>Key Responsibilities *</label>
              <textarea
                required
                rows={4}
                placeholder="Describe the day-to-day responsibilities..."
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60"
              />
            </div>

            <div>
              <label className={labelClass}>Qualifications & Requirements *</label>
              <textarea
                required
                rows={4}
                placeholder="List the skills and experience needed..."
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60"
              />
            </div>

            <div>
              <label className={labelClass}>Benefits</label>
              <textarea
                rows={3}
                placeholder="Health insurance, flexible hours..."
                className="w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60"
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