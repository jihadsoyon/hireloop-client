import Link from "next/link";
import { CircleCheck, Clock, Globe, Persons } from "@gravity-ui/icons";
import { getJobbyId } from "@/lib/api/jobs";

// Backend e text "\n- " diye lekha, tai line e bhag kore list banai
const toList = (text = "") =>
  text
    .split("\n")
    .map((line) => line.replace(/^-\s*/, "").trim())
    .filter(Boolean);

const formatSalary = ({ minSalary, maxSalary, frequency }) => {
  if (!minSalary && !maxSalary) return "Not disclosed";
  return `€${minSalary || 0} – €${maxSalary || 0} / ${frequency || "hour"}`;
};

const formatDate = (value) => {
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

function Logo({ src, name, size = "size-16" }) {
  return (
    <div className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-indigo-600/30`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="size-full object-cover" />
      ) : (
        <span className="text-lg font-semibold text-indigo-100">{getInitials(name)}</span>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-zinc-900/60 p-4">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Icon className="size-4" />
        {label}
      </div>
      <p className="text-sm font-medium text-slate-100">{value}</p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
      <h2 className="text-base font-semibold text-slate-100">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-300">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-500" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function JobDetailsPage({ params }) {
  const { id } = await params;
  const job = await getJobbyId(id);

  if (!job) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold text-slate-100">Job not found</h1>
        <p className="text-sm text-slate-400">This job may have been removed or the link is incorrect.</p>
        <Link href="/jobs" className="text-sm text-indigo-300 hover:text-indigo-200">
          ← Back to jobs
        </Link>
      </div>
    );
  }

  const responsibilities = toList(job.responsibilities);
  const requirements = toList(job.requirements);
  const benefits = toList(job.benefits);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
      <Link href="/jobs" className="w-fit text-sm text-slate-400 transition-colors hover:text-slate-100">
        ← Back to jobs
      </Link>

      {/* Hero */}
      <section className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Logo src={job.companyLogo} name={job.companyName} />
          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold text-slate-100">{job.jobTitle}</h1>
            <p className="text-sm text-slate-400">{job.companyName}</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                {job.jobType}
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                {job.category}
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

        <Link href={`/jobs/${id}/apply`}>
          <button type="button" className="h-11 shrink-0 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-6 text-sm font-medium text-white cursor-pointer">Apply Now</button>
        </Link>
      </section>

      {/* Quick info */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Clock} label="Salary range" value={formatSalary(job)} />
        <StatCard icon={Globe} label="Location" value={job.location || "—"} />
        <StatCard icon={Persons} label="Job type" value={job.jobType || "—"} />
        <StatCard icon={Clock} label="Deadline" value={formatDate(job.deadline)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Left: job content */}
        <div className="flex flex-col gap-6">
          {responsibilities.length > 0 && (
            <Section title="Job Description">
              <BulletList items={responsibilities} />
            </Section>
          )}

          {requirements.length > 0 && (
            <Section title="Requirements">
              <BulletList items={requirements} />
            </Section>
          )}

          {benefits.length > 0 && (
            <Section title="Benefits">
              <BulletList items={benefits} />
            </Section>
          )}
        </div>

        {/* Right: company overview */}
        <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
          <h2 className="text-base font-semibold text-slate-100">Company Overview</h2>

          <div className="mt-5 flex items-center gap-3">
            <Logo src={job.companyLogo} name={job.companyName} size="size-12" />
            <div>
              <p className="text-sm font-medium text-slate-100">{job.companyName}</p>
              <p className="text-xs text-slate-400">{job.companyIndustry || "—"}</p>
            </div>
          </div>

          <dl className="mt-6 flex flex-col gap-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Company size</dt>
              <dd className="text-right text-slate-200">{job.companyEmploye || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Industry</dt>
              <dd className="text-right text-slate-200">{job.companyIndustry || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">HQ</dt>
              <dd className="text-right text-slate-200">{job.companyLocation || "—"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Posted</dt>
              <dd className="text-right text-slate-200">{formatDate(job.createdAt)}</dd>
            </div>
          </dl>

          {job.companyWebsite && (
            <a
              href={job.companyWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              Visit Website
            </a>
          )}
        </aside>
      </div>
    </div>
  );
}