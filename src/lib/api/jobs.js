import { serverFetch } from "../core/server";

const baseUrl = process.env.NEXT_BASE_URL;

export const getCompanyJobs = async (companyId, status = "active") => {
  const res = await fetch(`${baseUrl}/api/jobs?companyId=${companyId}&status=${status}`);
  return res.json();
};

export const getJobs = async () => {
  return serverFetch("/api/jobs");
};

export const getJobbyId = async (id) => {
  const job = await serverFetch(`/api/jobs/${id}`);
  // Server error hole { error: "..." } ashe, seta job na
  return job?.error ? null : job;
};