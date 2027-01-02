import { getJobbyId } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';
import JobApply from './JobApply';
import Link from 'next/link';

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
        )
    }



    const job = await getJobbyId(id);

    return (
        <div>
            <JobApply applicant={user} job={job} />
        </div>
    );
};

export default ApplyPage;