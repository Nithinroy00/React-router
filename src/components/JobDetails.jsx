import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

const JobDetails = () => {

        const { id } = useParams()                                          //useParams- A React Router hook that gives you access to the URL parameters (dynamic parts of the route).
        const [jobDetails, setJobDetails] = useState(null)                  //[statevariable, setstatefunction]
        const [isLoading, setIsLoading] = useState(true)
        const [error, setError] = useState(null)

        useEffect(() => {                                                   //useeffect - used to run side effects like fetching data from outside...
            const fetchJobDetails = async () => {
                try {
                    const res = await fetch("http://localhost:5000/jobs/" + id);   //await - wait until the fetch() promise resolves before continuing.
                    if (!res.ok) {
                        throw new Error("Failed to fetch job details")
                    }
                    const data = await res.json();
                    setJobDetails(data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setIsLoading(false);
                }
            }

            fetchJobDetails();
        }, [id])

    if (isLoading) {
        return <p>Loading job details...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!jobDetails) {
        return <p>Job not found.</p>
    }

    return (
        <div>
            <p><b>Job Title:</b>{jobDetails.title}</p>  
        </div>
    )
}

export default JobDetails