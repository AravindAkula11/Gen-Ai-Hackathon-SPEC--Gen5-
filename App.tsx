import React, { useState } from 'react';
import Header from './components/Header';
import Home from './views/Home';
import PrivateJobs from './views/PrivateJobs';
import GovernmentJobs from './views/GovernmentJobs';
import JobTracker from './views/JobTracker';
import { View, Job, TrackedJob, JobStatus, User } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [trackedJobs, setTrackedJobs] = useState<TrackedJob[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView(View.Home); // Return to home on logout for better UX
  };

  const addJobToTracker = (job: Job) => {
    if (trackedJobs.find(tj => tj.id === job.id)) return;
    const newTrackedJob: TrackedJob = { ...job, status: JobStatus.Saved };
    setTrackedJobs(prevJobs => [...prevJobs, newTrackedJob]);
    alert(`"${job.title}" has been added to your Job Tracker!`);
    setCurrentView(View.JobTracker);
  };

  const updateJobStatus = (jobId: string, newStatus: JobStatus) => {
    setTrackedJobs(prevJobs => 
      prevJobs.map(job => 
        job.id === jobId ? { ...job, status: newStatus } : job
      )
    );
  };

  const renderView = () => {
    switch (currentView) {
      case View.Private:
        return <PrivateJobs trackedJobs={trackedJobs} onTrackJob={addJobToTracker} />;
      case View.Government:
        return <GovernmentJobs trackedJobs={trackedJobs} onTrackJob={addJobToTracker} />;
      case View.JobTracker:
        return <JobTracker trackedJobs={trackedJobs} onUpdateStatus={updateJobStatus} />;
      case View.Home:
      default:
        return <Home setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200">
      <Header 
        currentView={currentView} 
        setView={setCurrentView}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-4 py-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;