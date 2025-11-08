import React, { useState, useRef, useEffect } from 'react';
import { View, User } from '../types';
import Modal from './Modal';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
  currentUser: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, currentUser, onLogin, onLogout }) => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const NavLink: React.FC<{ view: View; children: React.ReactNode }> = ({ view, children }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => setView(view)}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
          isActive
            ? 'bg-sky-500 text-white shadow-lg'
            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
        }`}
      >
        {children}
      </button>
    );
  };

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User = {
      id: 'u1',
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      profilePictureUrl: `https://i.pravatar.cc/150?u=jane`
    };
    onLogin(mockUser);
    setIsLoginModalOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <>
      <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50 shadow-md shadow-slate-900/50">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="hidden md:block">
                <div className="flex items-baseline space-x-4">
                  <NavLink view={View.Home}>Home</NavLink>
                  <NavLink view={View.Private}>Private Sector</NavLink>
                  <NavLink view={View.Government}>Govt. Sector</NavLink>
                  <NavLink view={View.JobTracker}>Job Tracker</NavLink>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div onClick={() => setView(View.Home)} className="flex-shrink-0 cursor-pointer flex items-center space-x-2">
                <svg className="h-8 w-8 text-sky-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-xl font-bold text-white">Job Tracker</span>
              </div>
              
              <button className="relative p-2 text-slate-400 hover:text-white rounded-full hover:bg-slate-700 transition-colors">
                  <span className="sr-only">View notifications</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
              </button>

              <div className="relative">
                {currentUser ? (
                  <div ref={dropdownRef}>
                    <button onClick={() => setIsDropdownOpen(prev => !prev)} className="flex items-center space-x-2">
                      <img src={currentUser.profilePictureUrl} alt="Profile" className="h-9 w-9 rounded-full ring-2 ring-offset-2 ring-offset-slate-800 ring-sky-500" />
                    </button>
                    {isDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 z-50">
                        <div className="px-4 py-2 border-b border-slate-700">
                          <p className="text-sm font-medium text-white">{currentUser.name}</p>
                          <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                        </div>
                        <button
                          onClick={() => { setIsProfileModalOpen(true); setIsDropdownOpen(false); }}
                          className="block w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                        >
                          My Profile
                        </button>
                        <button
                          onClick={() => { onLogout(); setIsDropdownOpen(false); }}
                          className="block w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button onClick={() => setIsLoginModalOpen(true)} className="bg-sky-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-sky-500 transition-colors">
                    Login
                  </button>
                )}
              </div>
            </div>
          </div>
        </nav>
      </header>
      
      <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} title="Login to Job Tracker">
        <form onSubmit={handleMockLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email Address</label>
            <input type="email" id="email" defaultValue="jane.doe@example.com" required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-sky-500 focus:border-sky-500" />
          </div>
          <div>
            <label htmlFor="password"  className="block text-sm font-medium text-slate-300">Password</label>
            <input type="password" id="password" defaultValue="password" required className="mt-1 block w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white focus:ring-sky-500 focus:border-sky-500" />
          </div>
           <button type="submit" className="w-full bg-sky-600 text-white py-2 rounded-lg font-semibold hover:bg-sky-500 transition-colors duration-300">
             Login
           </button>
           <p className="text-xs text-slate-500 text-center">Note: This is a mock login. Any details will work.</p>
        </form>
      </Modal>

      {currentUser && (
        <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="My Profile">
          <div className="flex flex-col items-center text-center">
            <img src={currentUser.profilePictureUrl} alt="Profile" className="h-24 w-24 rounded-full mb-4 ring-4 ring-sky-500/50" />
            <h3 className="text-2xl font-bold text-white">{currentUser.name}</h3>
            <p className="text-slate-400">{currentUser.email}</p>
            <button className="mt-6 bg-slate-700 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-600 transition-colors disabled:opacity-50" disabled>
              Edit Profile (Coming Soon)
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};

export default Header;