import JobsBrowser from "@/components/jobs/JobsBrowser";
import { getJobs } from "@/lib/api/jobs";

export default async function JobsPage() {
  const jobs = await getJobs();
  const jobList = Array.isArray(jobs) ? jobs : [];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-100">Browse Jobs</h1>
        <p className="mt-1 text-sm text-slate-400">Find your next career move across our network.</p>
      </div>

      <JobsBrowser jobs={jobList} />
    </div>
  );
}