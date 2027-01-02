'use server'

const baseUrl = process.env.NEXT_BASE_URL;

export const createApplication = async(newApplicationData) => {
    const res = await fetch(`${baseUrl}/api/applications`, {
        method: 'POST',
        headers: {
            'Content-Type' : 'application/json',
        },
        body: JSON.stringify(newApplicationData)
    });

    return res.json()

}
