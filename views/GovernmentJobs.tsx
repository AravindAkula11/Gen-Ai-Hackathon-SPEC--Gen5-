import React, { useState } from 'react';
import { Job, GeneratedContent, TrackedJob, ExamAlert } from '../types';
import JobCard from '../components/JobCard';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { createStudyPlan, generateDailyTasks, summarizeCurrentAffairs } from '../services/geminiService';

const govJobsData: Job[] = [
    { 
        id: 'g1', title: 'Railway Group D', company: 'Indian Railways', location: 'Nationwide', type: 'Government', description: 'Recruitment for various posts in Level 1 of 7th CPC Pay Matrix.', 
        resources: { books: ['Lucent\'s General Knowledge', 'RS Aggarwal Quantitative Aptitude'], previousPapers: ['2018 Group D Paper', '2019 NTPC Paper'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?train,railway',
        officialLink: 'https://www.rrbcdg.gov.in/',
        vacancies: "1,03,769",
        ageLimit: "18-33 years",
        payScale: "Level 1 of 7th CPC Pay Matrix (Approx. ₹18,000 basic)",
        selectionProcess: ["Computer Based Test (CBT)", "Physical Efficiency Test (PET)", "Document Verification & Medical"],
        eligibility: ["10th Pass or ITI from institutions recognised by NCVT/SCVT."],
        cutOffHistory: [
            { year: 2022, category: 'General', marks: '71.86' },
            { year: 2022, category: 'OBC', marks: '68.55' },
        ]
    },
    { 
        id: 'g2', title: 'Police Constable', company: 'State Police Department', location: 'State-wise', type: 'Government', description: 'Join the police force to maintain law and order.', 
        resources: { books: ['Arihant General Knowledge', 'State-specific GK books'], previousPapers: ['State Police Constable 2021', 'SI Exam Paper 2020'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?police,officer',
        officialLink: '#',
        vacancies: 60244,
        ageLimit: "18-22 years (Relaxations applicable)",
        payScale: "Pay Band 5200-20200 Grade Pay 2000",
        selectionProcess: ["Written Examination", "Physical Standard Test (PST)", "Physical Efficiency Test (PET)"],
        eligibility: ["12th Pass from a recognized board.", "Eyesight: 6/6 and 6/9 of two eyes without correction.", "Must not have knock-knee, flat foot, varicose vein or squint in eyes."],
        cutOffHistory: [
            { year: 2021, category: 'General', marks: '70.5' },
            { year: 2021, category: 'OBC', marks: '67.2' },
        ]
    },
    { 
        id: 'g3', title: 'Mandal Revenue Officer (MRO)', company: 'State Public Service Commission', location: 'State-wise', type: 'Government', description: 'Administrative role in the revenue department at the Mandal level.', 
        resources: { books: ['Indian Polity by Laxmikanth', 'Economy by Ramesh Singh'], previousPapers: ['Group 2 Prelims 2022', 'Group 2 Mains 2022'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?government,office',
        officialLink: '#',
        vacancies: 'Varies by state notification',
        ageLimit: "18-42 years",
        payScale: "Varies by state, typically Group-II Officer scale",
        selectionProcess: ["Preliminary Exam", "Mains Exam", "Interview"],
        eligibility: ["Must hold a Bachelor's Degree from any recognised University in India."],
        cutOffHistory: [
            { year: 2022, category: 'General', marks: '103.5/150' },
            { year: 2022, category: 'BC-A', marks: '101.0/150' },
        ]
    },
    { 
        id: 'g4', title: 'SSC CGL', company: 'Staff Selection Commission', location: 'Nationwide', type: 'Government', description: 'Combined Graduate Level Examination for various Group B and C posts.', 
        resources: { books: ['Quantitative Aptitude by Arun Sharma', 'English by SP Bakshi'], previousPapers: ['SSC CGL Tier-1 2023', 'SSC CGL Tier-2 2023'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?examination,study',
        officialLink: 'https://ssc.nic.in/',
        vacancies: 8440,
        ageLimit: "Varies (18-27, 20-30, up to 32 years)",
        payScale: "Pay Level 4 to Pay Level 8",
        selectionProcess: ["Tier-I (Computer Based)", "Tier-II (Computer Based)"],
        eligibility: ["Bachelor's Degree from a recognized University.", "Specific posts may have additional requirements."],
        cutOffHistory: [
            { year: 2023, category: 'General (Auditor)', marks: '148.7' },
            { year: 2022, category: 'General (Auditor)', marks: '154.2' },
        ]
    },
    { 
        id: 'g5', title: 'Bank PO', company: 'IBPS', location: 'Nationwide', type: 'Government', description: 'Probationary Officer role in various public sector banks.', 
        resources: { books: ['Data Interpretation by Arun Sharma', 'Verbal Reasoning by RS Aggarwal'], previousPapers: ['IBPS PO Prelims 2023', 'SBI PO Mains 2022'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?bank,finance',
        officialLink: 'https://www.ibps.in/',
        vacancies: 3049,
        ageLimit: "20-30 years",
        payScale: "Approx. ₹52,000-₹55,000 per month",
        selectionProcess: ["Preliminary Exam", "Main Exam", "Interview"],
        eligibility: ["A degree (Graduation) in any discipline from a University recognised by the Govt. Of India."],
        cutOffHistory: [
            { year: 2023, category: 'General', marks: '58.5' },
            { year: 2022, category: 'General', marks: '59.75' },
        ]
    },
    { 
        id: 'g6', title: 'UPSC Civil Services', company: 'UPSC', location: 'Nationwide', type: 'Government', description: 'Premier civil services examination for roles like IAS, IPS, IFS.', 
        resources: { books: ['NCERTs (VI-XII)', 'Indian Polity by Laxmikanth'], previousPapers: ['CSE Prelims 2023', 'CSE Mains 2022'] }, 
        imageUrl: 'https://source.unsplash.com/400x300/?parliament,delhi',
        officialLink: 'https://www.upsc.gov.in/',
        vacancies: 1105,
        ageLimit: "21-32 years",
        payScale: "Starts at Level 10 (Approx. ₹56,100 basic)",
        selectionProcess: ["Preliminary Exam (Objective)", "Main Exam (Written)", "Personality Test (Interview)"],
        eligibility: ["Candidate must hold a degree of any of the Universities incorporated by an Act of the Central or State Legislature in India."],
        cutOffHistory: [
            { year: 2022, category: 'General', marks: '88.22' },
            { year: 2021, category: 'General', marks: '87.54' },
        ]
    },
];

const examAlertsData: ExamAlert[] = [
    { id: 'e1', examName: 'SSC CGL 2024', issuingBody: 'SSC', applicationStart: '24-Jun-2024', applicationEnd: '24-Jul-2024', examDate: 'Sep-Oct 2024 (Tentative)' },
    { id: 'e2', examName: 'IBPS Clerk 2024', issuingBody: 'IBPS', applicationStart: '01-Jul-2024', applicationEnd: '21-Jul-2024', examDate: 'Aug-Sep 2024 (Tentative)' },
    { id: 'e3', examName: 'UPSC ESE 2025', issuingBody: 'UPSC', applicationStart: '18-Sep-2024', applicationEnd: '08-Oct-2024', examDate: '09-Feb-2025' },
    { id: 'e4', examName: 'RRB NTPC 2024', issuingBody: 'Railway Recruitment Board', applicationStart: 'July 2024 (Expected)', applicationEnd: 'TBA', examDate: 'TBA' },
];

interface GovernmentJobsProps {
    trackedJobs: TrackedJob[];
    onTrackJob: (job: Job) => void;
}

const GovernmentJobs: React.FC<GovernmentJobsProps> = ({ trackedJobs, onTrackJob }) => {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isGeneratingTasks, setIsGeneratingTasks] = useState(false);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
    const [dailyTasks, setDailyTasks] = useState<string | null>(null);
    const [currentAffairsTopic, setCurrentAffairsTopic] = useState<string | null>(null);
    const [currentAffairsSummary, setCurrentAffairsSummary] = useState<string | null>(null);

    const handleSelectJob = (job: Job) => {
        setSelectedJob(job);
        setGeneratedContent(null);
        setDailyTasks(null);
    };

    const handleGeneratePlan = async () => {
        if (!selectedJob) return;
        setIsLoading(true);
        setGeneratedContent(null);
        setDailyTasks(null);
        const plan = await createStudyPlan(selectedJob.title);
        setGeneratedContent({ title: `AI Study Plan for ${selectedJob.title}`, content: plan });
        setIsLoading(false);
    };
    
    const handleGenerateTasks = async () => {
        if (!selectedJob) return;
        setIsGeneratingTasks(true);
        setDailyTasks(null);
        const tasks = await generateDailyTasks(selectedJob.title);
        setDailyTasks(tasks);
        setIsGeneratingTasks(false);
    }

    const handleSummarizeAffairs = async (topic: string) => {
        setIsSummarizing(true);
        setCurrentAffairsTopic(topic);
        setCurrentAffairsSummary(null);
        const summary = await summarizeCurrentAffairs(topic);
        setCurrentAffairsSummary(summary);
        setIsSummarizing(false);
    };

    const isJobTracked = (jobId: string) => trackedJobs.some(tj => tj.id === jobId);

    const affairTopics = ['National News', 'International Affairs', 'Economy & Banking', 'Sports'];
    
    const DetailItem: React.FC<{label: string, value: React.ReactNode}> = ({label, value}) => (
        <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{label}</p>
            <p className="text-slate-200 font-medium">{value}</p>
        </div>
    );

    return (
        <div>
            <div className="mb-12 p-8 bg-slate-800 rounded-2xl shadow-lg border border-slate-700">
                <h2 className="text-3xl font-bold text-emerald-400 mb-4">AI Current Affairs Helper</h2>
                <p className="text-slate-400 mb-6">Stay updated with the latest news. Select a topic, and our AI will provide a concise summary for your exam preparation.</p>
                <div className="flex flex-wrap gap-4 mb-6">
                    {affairTopics.map(topic => (
                        <button key={topic} onClick={() => handleSummarizeAffairs(topic)} disabled={isSummarizing} className="bg-slate-700 text-white py-2 px-4 rounded-lg font-semibold hover:bg-slate-600 transition-colors duration-300 disabled:bg-slate-600/50 disabled:cursor-not-allowed">
                            {topic}
                        </button>
                    ))}
                </div>
                {isSummarizing && <Spinner />}
                {currentAffairsSummary && (
                    <div className="mt-4 p-4 bg-slate-900 rounded-lg max-h-72 overflow-y-auto">
                        <h3 className="font-semibold text-lg text-white mb-2">Summary on {currentAffairsTopic}</h3>
                        <div className="prose prose-sm prose-invert text-slate-300 whitespace-pre-wrap font-sans" dangerouslySetInnerHTML={{ __html: currentAffairsSummary.replace(/\n/g, '<br />') }} />
                    </div>
                )}
            </div>
            
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-6">Upcoming Exam Corner</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {examAlertsData.map(alert => (
                        <div key={alert.id} className="bg-slate-800 p-5 rounded-lg border border-slate-700">
                            <h3 className="font-bold text-lg text-sky-400">{alert.examName}</h3>
                            <p className="text-sm text-slate-400 mb-3">{alert.issuingBody}</p>
                            <div className="text-xs text-slate-300 space-y-1">
                                <p><span className="font-semibold w-24 inline-block">Apply Starts:</span> {alert.applicationStart}</p>
                                <p><span className="font-semibold w-24 inline-block">Apply Ends:</span> {alert.applicationEnd}</p>
                                <p><span className="font-semibold w-24 inline-block">Exam Date:</span> {alert.examDate}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <h1 className="text-4xl font-bold text-white mb-8">Government Sector Opportunities</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {govJobsData.map(job => (
                    <JobCard key={job.id} job={job} onSelect={handleSelectJob} />
                ))}
            </div>

            {selectedJob && (
                <Modal isOpen={!!selectedJob} onClose={() => setSelectedJob(null)} title={selectedJob.title}>
                    <div className="space-y-6">
                        <p className="text-slate-300">{selectedJob.description}</p>
                        
                        <div className="bg-slate-900/50 p-4 rounded-lg space-y-4">
                             <h4 className="font-semibold text-emerald-300 text-lg mb-2 border-b border-emerald-300/20 pb-2">Key Details</h4>
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <DetailItem label="Pay Scale" value={selectedJob.payScale} />
                                <DetailItem label="Vacancies" value={selectedJob.vacancies} />
                                <DetailItem label="Age Limit" value={selectedJob.ageLimit} />
                             </div>
                        </div>
                        
                         <div className="bg-slate-900/50 p-4 rounded-lg">
                            <h4 className="font-semibold text-emerald-300 mb-3">Selection Process</h4>
                            <ol className="list-decimal list-inside space-y-2 text-slate-300">
                                {selectedJob.selectionProcess?.map(step => <li key={step}>{step}</li>)}
                            </ol>
                         </div>
                         
                         <div className="bg-slate-900/50 p-4 rounded-lg">
                            <h4 className="font-semibold text-emerald-300 mb-3">Eligibility Criteria</h4>
                            <ul className="list-disc list-inside space-y-2 text-slate-300">
                                {selectedJob.eligibility?.map(req => <li key={req}>{req}</li>)}
                            </ul>
                         </div>
                        
                         {selectedJob.cutOffHistory && selectedJob.cutOffHistory.length > 0 && (
                                <div className="bg-slate-900/50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-emerald-300 mb-3">Previous Year Cut-off Marks</h4>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-slate-700/50">
                                                <tr>
                                                    <th className="p-2 font-semibold">Year</th>
                                                    <th className="p-2 font-semibold">Category</th>
                                                    <th className="p-2 font-semibold">Marks</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {selectedJob.cutOffHistory.map((entry, index) => (
                                                    <tr key={index} className="border-b border-slate-700 last:border-b-0">
                                                        <td className="p-2">{entry.year}</td>
                                                        <td className="p-2">{entry.category}</td>
                                                        <td className="p-2">{entry.marks}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        
                        <div className="pt-4 border-t border-slate-700 space-y-4">
                             <a href={selectedJob.officialLink} target="_blank" rel="noopener noreferrer" className="w-full bg-green-600 text-white py-3 px-3 rounded-lg font-bold hover:bg-green-500 transition-colors duration-300 flex items-center justify-center text-center">
                                Apply Now
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                                </svg>
                             </a>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <button 
                                    onClick={handleGeneratePlan} 
                                    disabled={isLoading || isGeneratingTasks}
                                    className="w-full bg-emerald-600 text-white py-2 px-3 rounded-lg font-semibold hover:bg-emerald-500 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center text-sm"
                                >
                                     {isLoading ? '...' : '3-Month Roadmap'}
                                </button>
                                <button 
                                    onClick={handleGenerateTasks} 
                                    disabled={isGeneratingTasks || isLoading}
                                    className="w-full bg-sky-600 text-white py-2 px-3 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center text-sm"
                                >
                                     {isGeneratingTasks ? '...' : 'First Day Tasks'}
                                </button>
                                <button
                                    onClick={() => onTrackJob(selectedJob)}
                                    disabled={isJobTracked(selectedJob.id)}
                                    className="w-full bg-teal-600 text-white py-2 px-3 rounded-lg font-semibold hover:bg-teal-500 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center text-sm"
                                >
                                    {isJobTracked(selectedJob.id) ? 'Tracked' : 'Track Job'}
                                </button>
                            </div>
                        </div>

                        {(isLoading || isGeneratingTasks) && <Spinner />}

                        {dailyTasks && (
                             <div className="mt-4 p-4 bg-slate-900 rounded-lg">
                                <h3 className="font-semibold text-lg text-white mb-2">Your First Day Tasks</h3>
                                <div className="prose prose-sm prose-invert text-slate-300 whitespace-pre-wrap font-sans" dangerouslySetInnerHTML={{ __html: dailyTasks.replace(/\n/g, '<br />') }} />
                            </div>
                        )}

                        {generatedContent && (
                            <div className="mt-4 p-4 bg-slate-900 rounded-lg max-h-96 overflow-y-auto">
                                <h3 className="font-semibold text-lg text-white mb-2">{generatedContent.title}</h3>
                                <div className="prose prose-sm prose-invert text-slate-300 whitespace-pre-wrap font-sans" dangerouslySetInnerHTML={{ __html: generatedContent.content.replace(/\n/g, '<br />') }} />
                            </div>
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default GovernmentJobs;