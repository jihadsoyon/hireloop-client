"use client";

import { useMemo, useState } from "react";
import { Magnifier } from "@gravity-ui/icons";
import JobCard from "@/components/jobs/JobCard";

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];

// MongoDB _id er first 8 character hocche creation time (hex seconds)
const getTimeFromId = (id = "") => {
  const seconds = parseInt(id.substring(0, 8), 16);
  return isNaN(seconds) ? 0 : seconds * 1000;
};

export default function JobsBrowser({ jobs = [] }) {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recent");

  const toggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(searchInput.trim().toLowerCase());
  };

  const visibleJobs = useMemo(() => {
    const filtered = jobs.filter((job) => {
      const text = [job.jobTitle, job.companyName, job.category, job.location]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || text.includes(query);
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.jobType);
      const isRemote = job.remoteAllowed === true || job.jobType === "Remote";
      const matchesRemote = !remoteOnly || isRemote;

      return matchesSearch && matchesType && matchesRemote;
    });

    const sorted = [...filtered];

    if (sortBy === "salary") {
      sorted.sort((a, b) => Number(b.maxSalary || 0) - Number(a.maxSalary || 0));
    } else {
      sorted.sort((a, b) => getTimeFromId(b._id) - getTimeFromId(a._id));
    }

    return sorted;
  }, [jobs, query, selectedTypes, remoteOnly, sortBy]);

  return (
    <div className="flex flex-col gap-8">
      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <Magnifier className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Job title, keywords..."
            className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] pl-10 pr-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60"
          />
        </div>
        <button
          type="submit"
          className="h-11 rounded-lg bg-slate-50 px-6 text-sm font-medium text-slate-950 transition-colors hover:bg-white"
        >
          Search Jobs
        </button>
      </form>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Filters */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
          <h2 className="text-sm font-semibold text-slate-100">Filters</h2>

          <p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">Job Type</p>
          <div className="mt-3 flex flex-col gap-3">
            {jobTypes.map((type) => (
              <label key={type} className="flex items-center gap-2.5 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleType(type)}
                  className="size-4 accent-indigo-500"
                />
                {type}
              </label>
            ))}
          </div>

          <p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">Work Mode</p>
          <div className="mt-3">
            <label className="flex items-center gap-2.5 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={remoteOnly}
                onChange={(e) => setRemoteOnly(e.target.checked)}
                className="size-4 accent-indigo-500"
              />
              Remote
            </label>
          </div>
        </aside>

        {/* Results */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">
              Found <span className="font-semibold text-slate-100">{visibleJobs.length}</span> jobs
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-9 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-300 outline-none"
            >
              <option value="recent">Most Recent</option>
              <option value="salary">Highest Salary</option>
            </select>
          </div>

          {visibleJobs.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-10 text-center text-sm text-slate-500">
              No jobs found. Try a different search or filter.
            </div>
          )}

          {visibleJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </section>
      </div>
    </div>
  );
}