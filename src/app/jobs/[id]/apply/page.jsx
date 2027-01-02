import { getJobbyId } from "@/lib/api/jobs";
import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import React from "react";
import JobApply from "./JobApply";
import Link from "next/link";
import { getApplicationByApplicant } from "@/lib/api/applicatiion";

const ApplyPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUserSession();

  if (!user) {
    redirect(`/auth/signin?redirect=/jobs/${id}/apply`);
  }

  if (user.role !== "seeker") {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold text-slate-100">Job not found</h1>
        <Link href="/jobs" className="text-sm text-indigo-300 hover:text-indigo-200">
          ← Back to jobs
        </Link>
      </div>
    );
  }

  const applications = await getApplicationByApplicant(user.id);

  const plan = {
    name: "Free",
    maxApplicationsPerMonth: 3,
  };

  const job = await getJobbyId(id);

  const used = applications.length;
  const limit = plan.maxApplicationsPerMonth;
  const isLimitReached = used >= limit;
  const progress = Math.min((used / limit) * 100, 100);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <Link href={`/jobs/${id}`} className="text-sm text-slate-400 transition-colors hover:text-slate-100">
        ← Back to job
      </Link>

      {/* Usage card */}
      <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-slate-500">Current plan: {plan.name}</p>
          <h2 className="text-base font-semibold text-slate-100">
            You have applied {used} out of {limit} this month
          </h2>
          <p className="text-sm text-slate-400">Purchase a plan to apply for more positions.</p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="h-2 w-48 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full ${isLimitReached ? "bg-red-400" : "bg-gradient-to-r from-indigo-600 to-violet-500"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <Link
            href="/pricing"
            className="inline-flex h-10 items-center rounded-lg border border-white/10 bg-white/[0.03] px-4 text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
          >
            View plans
          </Link>
        </div>
      </section>

      {/* Limit reached */}
      {isLimitReached && (
        <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-300">
          You have reached your monthly limit on the {plan.name} plan. Upgrade to keep applying.
        </div>
      )}

      {/* Application form */}
      {!isLimitReached && (
        <div className="mt-6">
          <JobApply applicant={user} job={job} />
        </div>
      )}
    </div>
  );
};

export default ApplyPage;