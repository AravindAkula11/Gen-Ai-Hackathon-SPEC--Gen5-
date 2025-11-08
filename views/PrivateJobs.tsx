import React, { useState, useMemo } from 'react';
import { Job, Course, GeneratedContent, TrackedJob, Certification, Internship, ATSReport, ResumeData } from '../types';
import JobCard from '../components/JobCard';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import FileUpload from '../components/FileUpload';
import { generateInterviewQuestions, matchJobsToResume, getResumeATSScore, startMockInterview, generateResumeFromData } from '../services/geminiService';

const initialPrivateJobsData: Job[] = [
    { id: 'p1', title: 'Senior React Developer', company: 'Innovate Inc.', location: 'Remote', type: 'Private', description: 'Build and maintain our cutting-edge web applications using React and TypeScript.', skills: ['React', 'TypeScript', 'GraphQL', 'Next.js'], imageUrl: 'https://source.unsplash.com/400x300/?react,code' },
    { id: 'p2', title: 'Cloud Solutions Architect', company: 'SkyHigh Solutions', location: 'New York, NY', type: 'Private', description: 'Design and implement scalable cloud infrastructure on AWS and Azure.', skills: ['AWS', 'Azure', 'Terraform', 'Kubernetes'], imageUrl: 'https://source.unsplash.com/400x300/?cloud,server' },
    { id: 'p3', title: 'Data Scientist', company: 'QuantumLeap AI', location: 'San Francisco, CA', type: 'Private', description: 'Develop machine learning models to solve complex business problems.', skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL'], imageUrl: 'https://source.unsplash.com/400x300/?data,analytics' },
    { id: 'p4', title: 'Product Manager', company: 'NextGen Products', location: 'Austin, TX', type: 'Private', description: 'Lead the product lifecycle from conception to launch.', skills: ['Agile', 'JIRA', 'Roadmapping', 'UX/UI'], imageUrl: 'https://source.unsplash.com/400x300/?product,management' },
    { id: 'p5', title: 'Full-Stack Java Developer', company: 'CodeCrafters', location: 'Bangalore, IN', type: 'Private', description: 'Develop robust backend services with Spring Boot and modern frontend interfaces.', skills: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'], imageUrl: 'https://source.unsplash.com/400x300/?java,programming' },
    { id: 'p6', title: 'DevOps Engineer', company: 'DeployFast', location: 'Remote', type: 'Private', description: 'Automate our CI/CD pipelines and manage cloud infrastructure.', skills: ['Docker', 'Jenkins', 'Ansible', 'AWS'], imageUrl: 'https://source.unsplash.com/400x300/?devops,automation' },
];

const coursesData: Course[] = [
    { id: 'c1', title: 'Complete Web Development Bootcamp', provider: 'Udemy', icon: <></>, duration: '62.5 hours' },
    { id: 'c2', title: 'Python for Everybody', provider: 'Coursera', icon: <></>, duration: '19 hours' },
    { id: 'c3', title: 'Java Programming Masterclass', provider: 'Udemy', icon: <></>, duration: '80.5 hours' },
    { id: 'c4', title: 'AWS Certified Solutions Architect', provider: 'A Cloud Guru', icon: <></>, duration: '47 hours' },
];

const certificationsData: Certification[] = [
    { id: 'cert1', title: 'AWS Certified Cloud Practitioner', issuingBody: 'Amazon Web Services', field: 'Cloud Computing' },
    { id: 'cert2', title: 'Certified Information Systems Security Professional (CISSP)', issuingBody: 'ISC²', field: 'Cybersecurity' },
    { id: 'cert3', title: 'Google Certified Professional Data Engineer', issuingBody: 'Google', field: 'Data Science' },
    { id: 'cert4', title: 'Project Management Professional (PMP)', issuingBody: 'PMI', field: 'Management' },
];

const internshipsData: Internship[] = [
    { id: 'i1', title: 'Frontend Developer Intern', company: 'Innovate Inc.', location: 'Remote', duration: '3 Months', stipend: '$2000/month', skills: ['React', 'HTML', 'CSS'], description: 'Assist the frontend team in developing new features for our web app.', imageUrl: 'https://source.unsplash.com/400x300/?intern,code' },
    { id: 'i2', title: 'Data Analytics Intern', company: 'QuantumLeap AI', location: 'San Francisco, CA', duration: '6 Months', stipend: '$2500/month', skills: ['Python', 'SQL', 'Tableau'], description: 'Work with our data science team on data cleaning, analysis, and visualization.', imageUrl: 'https://source.unsplash.com/400x300/?analytics,desk' },
    { id: 'i3', title: 'Cloud Intern', company: 'SkyHigh Solutions', location: 'New York, NY', duration: '3 Months', stipend: 'Unpaid', skills: ['AWS', 'Linux'], description: 'Learn about cloud infrastructure and assist in managing our AWS environment.', imageUrl: 'https://source.unsplash.com/400x300/?cloud,data' },
    { id: 'i4', title: 'Product Management Intern', company: 'NextGen Products', location: 'Austin, TX', duration: '4 Months', stipend: '$1500/month', skills: ['JIRA', 'Agile'], description: 'Support product managers in market research, defining features, and tracking development.', imageUrl: 'https://source.unsplash.com/400x300/?product,team' },
];

const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
    <div className="bg-slate-800 p-4 rounded-lg flex items-center space-x-4 border border-slate-700 hover:bg-slate-700/50 transition-colors">
        <div className="bg-sky-500 p-3 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /></svg>
        </div>
        <div>
            <h4 className="font-semibold text-white">{course.title}</h4>
            <p className="text-sm text-slate-400">{course.provider} &middot; {course.duration}</p>
        </div>
    </div>
);

const CertificationCard: React.FC<{ cert: Certification }> = ({ cert }) => (
    <div className="bg-slate-800 p-4 rounded-lg flex items-center space-x-4 border border-slate-700 hover:bg-slate-700/50 transition-colors">
        <div className="bg-amber-500 p-3 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
        <div>
            <h4 className="font-semibold text-white">{cert.title}</h4>
            <p className="text-sm text-slate-400">{cert.issuingBody} &middot; {cert.field}</p>
        </div>
    </div>
);

const InternshipCard: React.FC<{ internship: Internship; onSelect: (internship: Internship) => void; }> = ({ internship, onSelect }) => (
    <div
      onClick={() => onSelect(internship)}
      className="bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
    >
      <div className="relative">
        <img className="w-full h-40 object-cover" src={internship.imageUrl} alt={internship.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-lg font-bold text-white">{internship.title}</h3>
          <p className="text-sm text-slate-300">{internship.company}</p>
        </div>
        <span className={`absolute top-2 right-2 text-xs font-semibold px-2 py-1 rounded-full bg-cyan-500 text-white`}>
          Internship
        </span>
      </div>
      <div className="p-4">
         <p className="text-xs text-slate-400 mb-2"><strong>Duration:</strong> {internship.duration} | <strong>Stipend:</strong> {internship.stipend}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {internship.skills?.slice(0, 3).map(skill => (
            <span key={skill} className="bg-slate-700 text-cyan-300 text-xs font-mono px-2 py-1 rounded">
              {skill}
            </span>
          ))}
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onSelect(internship); }}
          className="w-full bg-sky-600 text-white py-2 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300 group-hover:scale-105 transform">
          View Details
        </button>
      </div>
    </div>
);

// FIX: Changed JSX.Element to React.ReactElement to resolve namespace error.
const CareerToolCard: React.FC<{title: string, description: string, icon: React.ReactElement, onClick: () => void}> = ({ title, description, icon, onClick}) => (
    <div onClick={onClick} className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-sky-500 hover:bg-slate-700/50 transition-all cursor-pointer flex flex-col items-center text-center">
        <div className="bg-slate-700 p-4 rounded-full mb-4 text-sky-400">
            {icon}
        </div>
        <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
        <p className="text-sm text-slate-400">{description}</p>
    </div>
);


interface PrivateJobsProps {
    trackedJobs: TrackedJob[];
    onTrackJob: (job: Job) => void;
}

const PrivateJobs: React.FC<PrivateJobsProps> = ({ trackedJobs, onTrackJob }) => {
    const [jobs, setJobs] = useState<Job[]>(initialPrivateJobsData);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
    const [atsReport, setAtsReport] = useState<ATSReport | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [locationFilter, setLocationFilter] = useState('');
    const [skillFilter, setSkillFilter] = useState('');
    const [isMockInterviewModalOpen, setIsMockInterviewModalOpen] = useState(false);
    const [isResumeBuilderModalOpen, setIsResumeBuilderModalOpen] = useState(false);
    const [mockInterviewRole, setMockInterviewRole] = useState('');
    const [interviewQuestions, setInterviewQuestions] = useState<string[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [isGeneratingInterview, setIsGeneratingInterview] = useState(false);

    const handleSelectJob = (job: Job) => {
        setSelectedJob(job);
        setGeneratedContent(null);
    };

    const handleGenerateQuestions = async () => {
        if (!selectedJob || !selectedJob.skills) return;
        setIsLoading(true);
        setGeneratedContent(null);
        const questions = await generateInterviewQuestions(selectedJob.title, selectedJob.skills);
        setGeneratedContent({ title: `Interview Questions for ${selectedJob.title}`, content: questions });
        setIsLoading(false);
    };

    const handleFileUpload = async (file: File) => {
        setIsAnalyzing(true);
        setAtsReport(null);
        const reader = new FileReader();
        reader.onload = async (e) => {
            const text = e.target?.result as string;
            
            const report = await getResumeATSScore(text);
            setAtsReport(report);

            const recommendedIds = await matchJobsToResume(text, initialPrivateJobsData);
            
            const updatedJobs = initialPrivateJobsData.map(job => ({
                ...job,
                isRecommended: recommendedIds.includes(job.id)
            }));
            setJobs(updatedJobs);

            setIsAnalyzing(false);
        };
        reader.readAsText(file);
    };

    const handleStartInterview = async () => {
        if (!mockInterviewRole) return;
        setIsGeneratingInterview(true);
        setInterviewQuestions([]);
        const questions = await startMockInterview(mockInterviewRole);
        setInterviewQuestions(questions);
        setCurrentQuestionIndex(0);
        setIsGeneratingInterview(false);
    }
    
    const uniqueLocations = useMemo(() => {
        const locations = new Set(initialPrivateJobsData.map(j => j.location));
        return Array.from(locations);
    }, []);

    const sortedAndFilteredJobs = useMemo(() => {
        return jobs
            .filter(job => 
                (locationFilter === '' || job.location === locationFilter) &&
                (skillFilter === '' || job.skills?.some(s => s.toLowerCase().includes(skillFilter.toLowerCase())))
            )
            .sort((a, b) => (b.isRecommended ? 1 : 0) - (a.isRecommended ? 1 : 0));
    }, [jobs, locationFilter, skillFilter]);

    const isJobTracked = (jobId: string) => trackedJobs.some(tj => tj.id === jobId);

    return (
        <div>
            <div className="mb-12 p-8 bg-slate-800 rounded-2xl shadow-lg border border-slate-700">
                <h2 className="text-3xl font-bold text-indigo-400 mb-4">AI Resume Checker</h2>
                <p className="text-slate-400 mb-6">Upload your resume to get an instant ATS score, detailed feedback, and automatically see the most relevant jobs highlighted for you below.</p>
                <FileUpload onFileUpload={handleFileUpload} />
                {isAnalyzing && <div className="mt-4"><Spinner /></div>}
                {atsReport && (
                     <div className="mt-6 p-4 bg-slate-900 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col items-center justify-center text-center">
                            <h3 className="font-semibold text-lg text-white mb-2">ATS Score</h3>
                            <div className="relative w-32 h-32">
                                <svg className="w-full h-full" viewBox="0 0 36 36">
                                    <path className="text-slate-700" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                    <path className="text-emerald-400" strokeWidth="3" strokeDasharray={`${atsReport.score}, 100`} strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                </svg>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-bold text-white">{atsReport.score}</div>
                            </div>
                        </div>
                        <div className="md:col-span-2">
                             <h3 className="font-semibold text-lg text-white mb-2">AI Feedback:</h3>
                            <ul className="list-disc list-inside space-y-2 text-slate-300 text-sm">
                                {atsReport.feedback.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                     </div>
                )}
            </div>
            
            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-6">Career Prep Tools</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <CareerToolCard 
                        title="Mock Interview Simulator"
                        description="Practice for your next interview. Our AI will ask you relevant questions based on your desired job role."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V10a2 2 0 012-2h8z" /></svg>}
                        onClick={() => setIsMockInterviewModalOpen(true)}
                    />
                     <CareerToolCard 
                        title="AI Resume Builder"
                        description="Don't have a resume? Fill out a simple form and our AI will generate a professional resume for you."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                        onClick={() => setIsResumeBuilderModalOpen(true)}
                    />
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-6">Featured Courses</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {coursesData.map(course => <CourseCard key={course.id} course={course} />)}
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-6">Top Certifications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {certificationsData.map(cert => <CertificationCard key={cert.id} cert={cert} />)}
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-3xl font-bold text-white mb-6">Internship Opportunities</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {internshipsData.map(internship => (
                        <InternshipCard key={internship.id} internship={internship} onSelect={setSelectedInternship} />
                    ))}
                </div>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">Private Sector Opportunities</h1>
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1">
                    <label htmlFor="location-filter" className="sr-only">Filter by location</label>
                    <select id="location-filter" value={locationFilter} onChange={e => setLocationFilter(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-white focus:ring-sky-500 focus:border-sky-500">
                        <option value="">All Locations</option>
                        {uniqueLocations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                    </select>
                </div>
                 <div className="flex-1">
                    <label htmlFor="skill-filter" className="sr-only">Filter by skill</label>
                    <input type="text" id="skill-filter" value={skillFilter} onChange={e => setSkillFilter(e.target.value)} placeholder="Filter by skill (e.g., React, AWS)" className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-white focus:ring-sky-500 focus:border-sky-500" />
                 </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedAndFilteredJobs.map(job => (
                    <JobCard key={job.id} job={job} onSelect={handleSelectJob} />
                ))}
            </div>

            {selectedJob && (
                <Modal isOpen={!!selectedJob} onClose={() => setSelectedJob(null)} title={selectedJob.title}>
                    <div className="space-y-4">
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Company:</span> {selectedJob.company}</p>
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Location:</span> {selectedJob.location}</p>
                        <p className="text-slate-300">{selectedJob.description}</p>
                        <div className="flex flex-wrap gap-2">
                            {selectedJob.skills?.map(skill => (
                                <span key={skill} className="bg-slate-700 text-sky-300 text-xs font-mono px-2 py-1 rounded">{skill}</span>
                            ))}
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <button 
                                onClick={handleGenerateQuestions} 
                                disabled={isLoading}
                                className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-500 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? 'Generating...' : 'Gen. Interview Questions'}
                            </button>
                             <button
                                  onClick={() => onTrackJob(selectedJob)}
                                  disabled={isJobTracked(selectedJob.id)}
                                  className="w-full bg-teal-600 text-white py-2 rounded-lg font-semibold hover:bg-teal-500 transition-colors duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
                              >
                                  {isJobTracked(selectedJob.id) ? 'Tracked' : 'Track this Job'}
                              </button>
                        </div>

                        {isLoading && <Spinner />}
                        {generatedContent && (
                            <div className="mt-4 p-4 bg-slate-900 rounded-lg">
                                <h3 className="font-semibold text-lg text-white mb-2">{generatedContent.title}</h3>
                                <div className="prose prose-sm prose-invert text-slate-300 whitespace-pre-wrap font-sans" dangerouslySetInnerHTML={{ __html: generatedContent.content.replace(/\n/g, '<br />') }} />
                            </div>
                        )}
                    </div>
                </Modal>
            )}

             {isMockInterviewModalOpen && (
                <Modal isOpen={isMockInterviewModalOpen} onClose={() => setIsMockInterviewModalOpen(false)} title="Mock Interview Simulator">
                    {interviewQuestions.length === 0 ? (
                        <div className="space-y-4">
                            <p className="text-slate-400">Enter a job role you want to practice for. Our AI will generate a set of interview questions.</p>
                            <div>
                                <label htmlFor="job-role" className="block text-sm font-medium text-slate-300 mb-1">Job Role</label>
                                <input type="text" id="job-role" value={mockInterviewRole} onChange={e => setMockInterviewRole(e.target.value)} placeholder="e.g., Senior Python Developer" className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-sky-500 focus:border-sky-500" />
                            </div>
                            <button onClick={handleStartInterview} disabled={isGeneratingInterview || !mockInterviewRole} className="w-full bg-sky-600 text-white py-2 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300 disabled:bg-slate-600">
                                {isGeneratingInterview ? 'Generating...' : 'Start Interview'}
                            </button>
                            {isGeneratingInterview && <Spinner />}
                        </div>
                    ) : (
                        <div className="text-center">
                            <p className="text-slate-400 text-sm mb-2">Question {currentQuestionIndex + 1} of {interviewQuestions.length}</p>
                            <div className="bg-slate-900 p-6 rounded-lg min-h-[150px] flex items-center justify-center">
                                <p className="text-lg text-white">{interviewQuestions[currentQuestionIndex]}</p>
                            </div>
                            <button onClick={() => setCurrentQuestionIndex(prev => (prev + 1) % interviewQuestions.length)} className="mt-4 bg-sky-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300">
                                Next Question
                            </button>
                        </div>
                    )}
                </Modal>
            )}

            {isResumeBuilderModalOpen && (
                 <Modal isOpen={isResumeBuilderModalOpen} onClose={() => setIsResumeBuilderModalOpen(false)} title="AI Resume Builder">
                    <p className="text-sm text-slate-400 mb-4">This feature is coming soon! Fill out the form and an AI will draft a resume for you.</p>
                 </Modal>
            )}

            {selectedInternship && (
                <Modal isOpen={!!selectedInternship} onClose={() => setSelectedInternship(null)} title={selectedInternship.title}>
                    <div className="space-y-4">
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Company:</span> {selectedInternship.company}</p>
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Location:</span> {selectedInternship.location}</p>
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Duration:</span> {selectedInternship.duration}</p>
                        <p className="text-slate-400"><span className="font-semibold text-slate-200">Stipend:</span> {selectedInternship.stipend}</p>
                        <p className="text-slate-300">{selectedInternship.description}</p>
                        <div className="flex flex-wrap gap-2 items-center">
                            <span className="font-semibold text-slate-200">Skills:</span>
                            {selectedInternship.skills?.map(skill => (
                                <span key={skill} className="bg-slate-700 text-cyan-300 text-xs font-mono px-2 py-1 rounded">{skill}</span>
                            ))}
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default PrivateJobs;