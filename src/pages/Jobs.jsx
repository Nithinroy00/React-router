import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Jobs = () => {

    const [jobsData, setJobsData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch("http://localhost:5000/jobs");
                if (!res.ok) {
                    throw new Error("Failed to fetch jobs");
                }
                const data = await res.json();
                setJobsData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (isLoading) {
        return <p>Loading jobs...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="jobs">
           {jobsData.map((job)=>{
            return <Link key={job.id} to={job.id.toString()}>
                    <h4>{job.title}</h4>
                    <p>{job.location}</p>
            </Link>
           })}
        </div>
    )
}
export default Jobs