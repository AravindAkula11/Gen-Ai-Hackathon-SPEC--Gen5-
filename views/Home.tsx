import React from 'react';
import { View } from '../types';

interface HomeProps {
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="space-y-20 sm:space-y-32 md:space-y-40">
      <div className="relative isolate">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#80ff89] to-[#0ea5e9] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
        </div>
        
        <div className="mx-auto max-w-2xl text-center py-12">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Unlock Your Dream Career
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Your personalized gateway to the best job opportunities. We leverage AI to provide you with tailored resources, interview prep, and career roadmaps.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={() => setView(View.Private)}
                className="rounded-md bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-transform transform hover:scale-105"
              >
                Explore Private Jobs
              </button>
              <button
                onClick={() => setView(View.Government)}
                className="rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 transition-transform transform hover:scale-105"
              >
                Explore Govt. Jobs
              </button>
            </div>
             <div className="mt-16">
                <p className="text-sm text-slate-500">A vision from the founder</p>
                <p className="text-xl font-semibold text-slate-300 tracking-wide">Aravind Akula</p>
            </div>
        </div>
      </div>
      
      <div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-center text-3xl font-bold leading-8 text-white mb-12">Choose Your Path</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div 
                onClick={() => setView(View.Private)} 
                className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl shadow-lg hover:shadow-indigo-500/40 transition-shadow duration-300 cursor-pointer transform hover:-translate-y-2 border border-slate-700 flex flex-col items-center text-center"
              >
                <div className="mb-4 text-indigo-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="text-2xl font-bold text-indigo-400 mb-3">Private Sector</h3>
                <p className="text-slate-400">Explore opportunities in tech, finance, marketing, and more. Get AI-powered resume analysis and interview practice.</p>
              </div>
              
              <div 
                onClick={() => setView(View.Government)} 
                className="bg-slate-800/50 backdrop-blur-md p-8 rounded-2xl shadow-lg hover:shadow-emerald-500/40 transition-shadow duration-300 cursor-pointer transform hover:-translate-y-2 border border-slate-700 flex flex-col items-center text-center"
              >
                 <div className="mb-4 text-emerald-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m2-8h2m-2 4h2m-2 4h2M15 7h2m-2 4h2m-2 4h2m4-12H5a2 2 0 00-2 2v16h18V5a2 2 0 00-2-2z" /></svg>
                 </div>
                <h3 className="text-2xl font-bold text-emerald-400 mb-3">Government Sector</h3>
                <p className="text-slate-400">Stay updated on all government job notifications. Access study plans, previous papers, and cut-off analysis.</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;