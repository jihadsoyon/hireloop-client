'use server';

const baseUrl = (process.env.NEXT_BASE_URL || '').replace(/\/+$/, '');

export const createCompany = async (companyData) => {
  const res = await fetch(`${baseUrl}/api/companies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(companyData),
    cache: 'no-store',
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || !data) {
    return { error: `Company create failed (status ${res.status})` };
  }

  return data;
};