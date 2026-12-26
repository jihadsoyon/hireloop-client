'use client'

import { RecentApplicationsTable } from '@/components/dashboard/RecentApplicationsTable';
import { StatsGrid } from '@/components/dashboard/StatsCard';
import { useSession } from '@/lib/auth-client';
import { recruiterApplications } from '@/lib/dashboard-applications';
import { recruiterStats } from '@/lib/dashboard-stats';
import React from 'react';

const RecruiterDashboardPage = () => {
    const {data: session, isPending} = useSession();
    if(isPending){
        return <div>Loading....</div>
    }

    const user = session?.user;
    console.log('session data in recruiter page', user);

    return (
        <div className='p-5 space-y-6'>
           <h2 className="text-xl font-semibold text-slate-100 my-4">Welcome back {user?.name}</h2>
           <StatsGrid stats={recruiterStats} />
           <RecentApplicationsTable applications={recruiterApplications} />
        </div>
    );
};

export default RecruiterDashboardPage;