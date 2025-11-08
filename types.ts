import type { ReactElement } from 'react';

export enum View {
  Home = 'home',
  Private = 'private',
  Government = 'government',
  JobTracker = 'job-tracker',
}

export enum JobStatus {
  Saved = 'Saved',
  Applied = 'Applied',
  Interviewing = 'Interviewing',
  Offer = 'Offer',
  Rejected = 'Rejected',
}

export interface User {
  id: string;
  name: string;
  email: string;
  profilePictureUrl: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location:string;
  type: 'Private' | 'Government';
  description: string;
  skills?: string[];
  resources?: {
    books: string[];
    previousPapers: string[];
  };
  cutOff?: string;
  cutOffHistory?: {
    year: number;
    category: string;
    marks: string;
  }[];
  imageUrl: string;
  isRecommended?: boolean;
  // Government Job Specific Fields
  officialLink?: string;
  vacancies?: number | string;
  ageLimit?: string;
  payScale?: string;
  selectionProcess?: string[];
  eligibility?: string[];
}

export interface TrackedJob extends Job {
    status: JobStatus;
}


export interface Course {
    id: string;
    title: string;
    provider: string;
    icon: ReactElement;
    duration: string;
}

export interface Certification {
  id: string;
  title: string;
  issuingBody: string;
  field: string;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  skills: string[];
  description: string;
  imageUrl: string;
}

export interface GeneratedContent {
    title: string;
    content: string;
}

export interface ATSReport {
  score: number;
  feedback: string[];
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
  experiences: { title: string; company: string; duration: string; description: string }[];
  education: { degree: string; school: string; duration: string }[];
  skills: string;
}

export interface ExamAlert {
    id: string;
    examName: string;
    issuingBody: string;
    applicationStart: string;
    applicationEnd: string;
    examDate: string;
}