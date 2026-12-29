import React from 'react';
import RecruiterCompanyPage from './RecruiterCompanyPage';
import { getUserSession } from '@/lib/core/session';
import { getRecruiterCompany } from '@/lib/api/companies';

const CompanyPage = async() => {

    const user = await getUserSession();
    console.log(user, 'user from company page');
    const company = await getRecruiterCompany(user?.id);


    return (
        <div>
            <RecruiterCompanyPage recruiter={user} recruiterCompany={company}/>
        </div>
    );
};

export default CompanyPage;