import Link from "next/link";
import { ArrowRight } from "@gravity-ui/icons";
import { Table } from "@heroui/react";

const statusStyles = {
  New: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  Reviewing: "border-amber-500/20 bg-amber-500/10 text-amber-300",
  Interviewing: "border-indigo-500/20 bg-indigo-500/10 text-indigo-300",
  Rejected: "border-red-500/20 bg-red-500/10 text-red-400",
  Hired: "border-sky-500/20 bg-sky-500/10 text-sky-300",
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

function CandidateAvatar({ name, image }) {
  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        className="size-8 shrink-0 rounded-full border border-white/10 object-cover"
      />
    );
  }

  return (
    <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-indigo-600/30 text-xs font-semibold text-indigo-100">
      {getInitials(name)}
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        statusStyles[status] ?? "border-white/10 bg-white/5 text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

export function RecentApplicationsTable({
  title = "Recent Applications",
  applications = [],
  viewAllHref = "/dashboard/recruiter/applications",
  className = "",
}) {
  return (
    <section
      className={`flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 ${className}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-100">{title}</h2>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
        >
          View all
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label={title} className="min-w-[760px]">
            <Table.Header>
              <Table.Column isRowHeader className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Candidate Name
              </Table.Column>
              <Table.Column className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Role
              </Table.Column>
              <Table.Column className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Date Applied
              </Table.Column>
              <Table.Column className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Experience
              </Table.Column>
              <Table.Column className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Status
              </Table.Column>
            </Table.Header>

            <Table.Body items={applications}>
              {(app) => (
                <Table.Row key={app.id} id={app.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <CandidateAvatar name={app.name} image={app.image} />
                      <span className="text-sm font-medium text-slate-100">{app.name}</span>
                    </div>
                  </Table.Cell>
                  <Table.Cell className="text-sm text-slate-300">{app.role}</Table.Cell>
                  <Table.Cell className="text-sm text-slate-400">{app.appliedAt}</Table.Cell>
                  <Table.Cell className="text-sm text-slate-400">{app.experience}</Table.Cell>
                  <Table.Cell>
                    <StatusBadge status={app.status} />
                  </Table.Cell>
                </Table.Row>
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </section>
  );
}