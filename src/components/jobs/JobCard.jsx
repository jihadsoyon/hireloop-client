import Link from "next/link";
import { CircleCheck, Globe, Persons } from "@gravity-ui/icons";

const formatSalary = ({ minSalary, maxSalary, frequency }) => {
  if (!minSalary && !maxSalary) return "Salary not disclosed";
  return `€${minSalary || 0} – €${maxSalary || 0} / ${frequency || "hour"}`;
};

const formatDeadline = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (isNaN(date)) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

export default function JobCard({ job }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 transition-colors hover:border-indigo-500/30 sm:flex-row sm:items-center sm:justify-between">
      {/* Left: logo + title + company */}
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-indigo-600/30">
          {job.companyLogo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={job.companyLogo} alt={job.companyName} className="size-full object-cover" />
          ) : (
            <span className="text-sm font-semibold text-indigo-100">{getInitials(job.companyName)}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <Link
            href={`/jobs/${job._id}`}
            className="text-base font-semibold text-slate-100 transition-colors hover:text-indigo-300"
          >
            {job.jobTitle}
          </Link>
          <p className="text-sm text-slate-400">{job.companyName}</p>

          {/* Tags */}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
              {formatSalary(job)}
            </span>
            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
              {job.jobType}
            </span>
            {job.remoteAllowed && (
              <span className="inline-flex items-center gap-1 rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-1 text-xs text-sky-300">
                <CircleCheck className="size-3" />
                Remote OK
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right: location, category, deadline */}
      <div className="flex flex-col gap-2 text-sm text-slate-400 sm:items-end">
        <p className="flex items-center gap-1.5">
          <Globe className="size-4" />
          {job.location}
        </p>
        <p className="flex items-center gap-1.5">
          <Persons className="size-4" />
          {job.category}
        </p>
        <p className="text-xs text-slate-500">Deadline: {formatDeadline(job.deadline)}</p>
      </div>
    </article>
  );
}