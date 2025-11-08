import React from 'react';
import { TrackedJob, JobStatus } from '../types';

interface JobTrackerProps {
    trackedJobs: TrackedJob[];
    onUpdateStatus: (jobId: string, newStatus: JobStatus) => void;
}

const statusColors: { [key in JobStatus]: string } = {
    [JobStatus.Saved]: 'bg-slate-500',
    [JobStatus.Applied]: 'bg-sky-500',
    [JobStatus.Interviewing]: 'bg-amber-500',
    [JobStatus.Offer]: 'bg-emerald-500',
    [JobStatus.Rejected]: 'bg-red-500',
};

const statusBorders: { [key in JobStatus]: string } = {
    [JobStatus.Saved]: 'border-slate-500',
    [JobStatus.Applied]: 'border-sky-500',
    [JobStatus.Interviewing]: 'border-amber-500',
    [JobStatus.Offer]: 'border-emerald-500',
    [JobStatus.Rejected]: 'border-red-500',
};


const TrackedJobCard: React.FC<{ job: TrackedJob; onUpdateStatus: (jobId: string, newStatus: JobStatus) => void; }> = ({ job, onUpdateStatus }) => {
    
    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onUpdateStatus(job.id, e.target.value as JobStatus);
    };

    return (
        <div className={`bg-slate-800 p-4 rounded-lg shadow-md mb-4 border-l-4 ${statusBorders[job.status]}`}>
            <h4 className="font-bold text-white">{job.title}</h4>
            <p className="text-sm text-slate-400 mb-3">{job.company}</p>
            <div className="mt-2">
                <label htmlFor={`status-${job.id}`} className="sr-only">Update Status</label>
                <select 
                    id={`status-${job.id}`}
                    value={job.status}
                    onChange={handleStatusChange}
                    className="w-full bg-slate-700 text-white text-sm rounded-md p-2 border border-slate-600 focus:ring-sky-500 focus:border-sky-500"
                >
                    {Object.values(JobStatus).map(status => (
                        <option key={status} value={status}>{status}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};


const JobTracker: React.FC<JobTrackerProps> = ({ trackedJobs, onUpdateStatus }) => {
    
    const columns = Object.values(JobStatus).map(status => ({
        status,
        jobs: trackedJobs.filter(job => job.status === status),
    }));

    if (trackedJobs.length === 0) {
        return (
             <div className="text-center py-16">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <h2 className="mt-4 text-2xl font-bold text-white">Your Job Tracker is Empty</h2>
                <p className="mt-2 text-slate-400">Start by finding jobs in the Private or Government sectors and track them here.</p>
            </div>
        )
    }

    return (
        <div>
            <h1 className="text-4xl font-bold text-white mb-8">My Job Application Tracker</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {columns.map(({ status, jobs }) => (
                    <div key={status} className="bg-slate-900/50 rounded-lg p-4">
                        <div className="flex items-center mb-4 border-b border-slate-700 pb-3">
                            <span className={`w-3 h-3 rounded-full mr-3 ${statusColors[status]}`}></span>
                            <h3 className="font-semibold text-white uppercase tracking-wider text-sm">{status} ({jobs.length})</h3>
                        </div>
                        <div className="space-y-4 h-[calc(100%-4rem)] overflow-y-auto">
                            {jobs.length > 0 ? (
                                jobs.map(job => (
                                    <TrackedJobCard key={job.id} job={job} onUpdateStatus={onUpdateStatus} />
                                ))
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <p className="text-sm text-slate-500 text-center italic py-4">No jobs in this stage.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobTracker;