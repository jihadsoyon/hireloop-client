import React from 'react';
import PostJobForm from './PostJobForm';
import { getLoggedinRecruiterCompany } from '@/lib/api/companies';

const PostJobPage = async() => {

    const company = await getLoggedinRecruiterCompany()


    return (
        <div>
            <PostJobForm company={company}/>
        </div>
    );
};

export default PostJobPage;