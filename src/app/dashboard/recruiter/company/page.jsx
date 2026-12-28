"use client";

import { useState } from "react";
import { Globe, Plus } from "@gravity-ui/icons";
import RegisterCompanyModal from "@/components/dashboard/RegisterCompanyModal";

export default function RecruiterCompanyPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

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

      {/* Empty state */}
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

      <RegisterCompanyModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Register New Company"
      />
    </div>
  );
}