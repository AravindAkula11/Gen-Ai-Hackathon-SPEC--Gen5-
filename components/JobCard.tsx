import React from 'react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
  onSelect: (job: Job) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onSelect }) => {
  const isRecommended = job.isRecommended;

  return (
    <div
      onClick={() => onSelect(job)}
      className={`bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-sky-500/30 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group ${isRecommended ? 'ring-2 ring-offset-2 ring-offset-slate-900 ring-emerald-400' : ''}`}
    >
      <div className="relative">
        <img className="w-full h-40 object-cover" src={job.imageUrl} alt={job.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-lg font-bold text-white">{job.title}</h3>
          <p className="text-sm text-slate-300">{job.company}</p>
        </div>
        <span className={`absolute top-2 right-2 text-xs font-semibold px-2 py-1 rounded-full ${job.type === 'Private' ? 'bg-indigo-500 text-white' : 'bg-emerald-500 text-white'}`}>
          {job.type}
        </span>
         {isRecommended && (
          <span className="absolute top-2 left-2 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500 text-white animate-pulse">
            Recommended
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-sm text-slate-400 mb-3 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            {job.location}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills?.slice(0, 3).map(skill => (
            <span key={skill} className="bg-slate-700 text-sky-300 text-xs font-mono px-2 py-1 rounded">
              {skill}
            </span>
          ))}
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onSelect(job); }}
          className="w-full bg-sky-600 text-white py-2 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300 group-hover:scale-105 transform">
          View Details
        </button>
      </div>
    </div>
  );
};

export default JobCard;
