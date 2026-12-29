
"use client";

import { useState } from "react";
import { Globe, Pencil, Plus } from "@gravity-ui/icons";
import RegisterCompanyModal from "@/components/dashboard/RegisterCompanyModal";

const statusStyles = {
  pending: "border-amber-500/20 bg-amber-500/10 text-amber-300",
  approved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  rejected: "border-red-500/20 bg-red-500/10 text-red-400",
};

function StatusBadge({ status = "pending" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[status] ?? statusStyles.pending
        }`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm text-slate-200">{value || "—"}</p>
    </div>
  );
}

export default function RecruiterCompanyPage({ recruiter, recruiterCompany }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const company = recruiterCompany?._id ? recruiterCompany : null;

  return (
    <div className="w-full p-6">
      {/* Header */}
      <div className="mb-6">
        <p className="text-xs text-slate-500">Dashboard › My Company</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-100">My Company</h1>
        <p className="mt-1 text-sm text-slate-400">
          Manage your company profile and verification status.
        </p>
      </div>

      {!company ? (
        /* Empty state */
        <section className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 px-6 py-16 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Globe className="size-6 text-slate-300" />
          </div>

          <h2 className="text-xl font-semibold text-slate-100">Company not registered yet</h2>
          <p className="max-w-md text-sm text-slate-400">
            Set up your business profile to start posting high-performance job listings and manage your talent loop.
          </p>

          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-50 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-white"
            >
              <Plus className="size-4" />
              Register your company
            </button>

            <button
              type="button"
              className="h-10 rounded-lg border border-white/10 bg-white/[0.03] px-5 text-sm text-slate-200 transition-colors hover:text-white"
            >
              View FAQ
            </button>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Need specialized assistance?{" "}
            <span className="text-slate-300">Contact our enterprise support team.</span>
          </p>
        </section>
      ) : (
        /* Registered state */
        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-indigo-600/30">
                {company.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={company.logo} alt={company.name} className="size-full object-cover" />
                ) : (
                  <span className="text-lg font-semibold text-indigo-100">
                    {company.name?.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-slate-100">{company.name}</h2>
                  <StatusBadge status={company.status} />
                </div>
                <p className="text-sm text-slate-400">{company.industry}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 text-sm text-slate-200 transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Pencil className="size-4" />
              Edit
            </button>
          </section>

          <section className="grid gap-6 rounded-2xl border border-white/10 bg-zinc-900/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
            <DetailItem label="Industry" value={company.industry} />
            <DetailItem label="Location" value={company.location} />
            <DetailItem label="Employees" value={company.employees} />
            <DetailItem label="Website" value={company.website} />
          </section>

          <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
            <p className="text-xs text-slate-500">About</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{company.description}</p>
          </section>
        </div>
      )}

      {/* Register ar Edit dui-i ei modal. Open holey mount hoy, tai form data fresh thake */}
      {isModalOpen && (
        <RegisterCompanyModal
          open
          recruiter={recruiter}
          company={company}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}