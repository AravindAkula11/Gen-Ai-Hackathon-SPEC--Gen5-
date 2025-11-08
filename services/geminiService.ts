import { GoogleGenAI, Type } from "@google/genai";
import { Job, ATSReport, ResumeData } from "../types";

// Ensure API_KEY is available in the environment
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // A real app would have more robust error handling or a check at startup.
  console.warn("Gemini API key not found. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

// Helper function to handle potential API errors
const safeApiCall = async <T,>(apiCall: () => Promise<T>, fallback: T): Promise<T> => {
    if (!API_KEY) return fallback;
    try {
        return await apiCall();
    } catch (error) {
        console.error("Gemini API call failed:", error);
        return fallback;
    }
};

export const generateInterviewQuestions = async (jobTitle: string, skills: string[]): Promise<string> => {
    const prompt = `Generate 5-7 insightful interview questions for a "${jobTitle}" position. The ideal candidate should have experience with ${skills.join(', ')}. Include a mix of technical, behavioral, and situational questions. Format the output as a clean, readable markdown list.`;
    
    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        }),
        { text: "Could not generate questions at this time. Please check your API key and try again." }
    );
    return response.text;
};

export const createStudyPlan = async (jobTitle: string): Promise<string> => {
    const prompt = `Create a comprehensive 3-month study plan and roadmap for someone preparing for the "${jobTitle}" examination. Break it down month-by-month and week-by-week. For each week, suggest key topics to cover, recommended study resources (like specific books or websites), and practice strategies. The output should be well-structured and easy to follow using markdown.`;

    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        }),
        { text: "Could not generate a study plan. Please check your API key and try again." }
    );
    return response.text;
};

export const getResumeATSScore = async (resumeText: string): Promise<ATSReport> => {
    const prompt = `Analyze the following resume text from the perspective of an Applicant Tracking System (ATS) for a software engineering role. Provide a score out of 100 based on clarity, keyword optimization (e.g., specific technologies, action verbs), and standard formatting. Also, provide 3-5 specific, actionable suggestions for improvement. 

Return ONLY a valid JSON object with the following structure: { "score": number, "feedback": string[] }. Do not include any other text, explanation, or markdown formatting.

Resume Text:
---
${resumeText}
---
`;

    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                // FIX: Added responseSchema to ensure a structured JSON response.
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: {
                            type: Type.NUMBER,
                            description: "The calculated ATS score for the resume, from 0 to 100."
                        },
                        feedback: {
                            type: Type.ARRAY,
                            description: "A list of actionable feedback points to improve the resume.",
                            items: {
                                type: Type.STRING
                            }
                        }
                    },
                    required: ["score", "feedback"],
                }
            }
        }),
        { text: '{ "score": 0, "feedback": ["Could not analyze the resume. Please check your API key and try again."] }' }
    );
    
    try {
        const resultText = response.text.replace(/```json|```/g, '').trim();
        const report = JSON.parse(resultText);
        if (typeof report.score === 'number' && Array.isArray(report.feedback)) {
            return report;
        }
        throw new Error("Invalid response format");
    } catch (e) {
        console.error("Failed to parse ATS score response:", e);
        return { score: 0, feedback: ["Failed to parse the analysis from the AI."] };
    }
};

export const matchJobsToResume = async (resumeText: string, jobListings: Job[]): Promise<string[]> => {
    const simplifiedJobs = jobListings.map(({ id, title, description, skills }) => ({ id, title, description, skills }));

    const prompt = `Based on the following resume, identify the top 3 most suitable jobs from the provided list. Return ONLY a JSON array of the job IDs, like ["p1", "p3"]. Do not include any other text or explanation.

Resume:
---
${resumeText}
---

Job Listings:
---
${JSON.stringify(simplifiedJobs, null, 2)}
---
`;
    
    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                // FIX: Added responseSchema to ensure a structured JSON response.
                responseSchema: {
                    type: Type.ARRAY,
                    description: "An array of the top 3 most suitable job IDs.",
                    items: {
                        type: Type.STRING
                    }
                }
            }
        }),
        { text: "[]" }
    );
    
    try {
        const resultText = response.text.replace(/```json|```/g, '').trim();
        const matchedIds = JSON.parse(resultText);
        return Array.isArray(matchedIds) ? matchedIds : [];
    } catch (e) {
        console.error("Failed to parse job match response:", e);
        return [];
    }
};

export const generateDailyTasks = async (jobTitle: string): Promise<string> => {
    const prompt = `Create a short, actionable list of 3-5 tasks for the first day of preparation for a "${jobTitle}" examination. The tasks should be focused and achievable in one day. Format as a simple markdown list.`;
    
    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        }),
        { text: "Could not generate daily tasks. Please try again." }
    );
    return response.text;
};

export const startMockInterview = async (jobTitle: string): Promise<string[]> => {
    const prompt = `Generate a list of 10 interview questions for a mock interview for a "${jobTitle}" position. Include a mix of behavioral, technical, and situational questions. Return ONLY a JSON array of strings, where each string is a question. Do not include any other text, explanation, or markdown.`;
    
    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                // FIX: Added responseSchema to ensure a structured JSON response.
                responseSchema: {
                    type: Type.ARRAY,
                    description: "An array of 10 interview questions.",
                    items: {
                        type: Type.STRING
                    }
                }
            }
        }),
        { text: '["Could not generate interview questions at this time. Please try again."]' }
    );
    
    try {
        const resultText = response.text.replace(/```json|```/g, '').trim();
        const questions = JSON.parse(resultText);
        return Array.isArray(questions) ? questions : ["There was an error generating questions."];
    } catch (e) {
        console.error("Failed to parse mock interview questions:", e);
        return ["There was an error generating questions."];
    }
};

export const generateResumeFromData = async (data: ResumeData): Promise<string> => {
    const prompt = `Based on the following structured data, generate a professional, well-formatted resume in Markdown. Use strong action verbs and a clear, concise tone. Ensure the output is clean Markdown text only.

Data:
---
Full Name: ${data.fullName}
Contact: ${data.email} | ${data.phone} | ${data.linkedin}

Summary:
${data.summary}

Experience:
${data.experiences.map(exp => `- **${exp.title}** at ${exp.company} (${exp.duration})\n  - ${exp.description.replace(/\n/g, '\n  - ')}`).join('\n')}

Education:
${data.education.map(edu => `- **${edu.degree}**, ${edu.school} (${edu.duration})`).join('\n')}

Skills:
${data.skills}
---
`;

    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        }),
        { text: "Could not generate resume at this time. Please try again." }
    );
    
    return response.text;
};

export const summarizeCurrentAffairs = async (topic: string): Promise<string> => {
    const prompt = `Provide a concise summary of the most important current affairs from the last week related to "${topic}". The summary should be easy to remember for a competitive exam aspirant. Use bullet points and highlight key names, dates, or figures. Format the output as clean markdown.`;

    const response = await safeApiCall(
        () => ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        }),
        { text: "Could not generate a summary at this time. Please try again." }
    );
    return response.text;
};