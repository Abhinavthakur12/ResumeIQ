"use client";

import { useState } from "react";
import UploadCard from "./components/UploadCard";
import ResumeAnalysis from "./components/ResumeAnalysis";
import RoleMatch from "./components/RoleMatch";

type Tab = "resume" | "role";

interface ResumeResult {
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

interface RoleResult {
  roleMatch: number;
  verdict: string;
  ats_score:number;
  ats_feedback:string;
  presentSkills: string[];
  missingSkills: string[];
  roadmap: string[];
}

const cleanJSON = (text: string) => text.replace(/```json|```/g, "").trim();

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("resume");

  // Resume Analysis state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeResult, setResumeResult] = useState<ResumeResult | null>(null);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeError, setResumeError] = useState<string | null>(null);

  // Role Match state
  const [roleFile, setRoleFile] = useState<File | null>(null);
  const [role, setRole] = useState("");
  const [roleResult, setRoleResult] = useState<RoleResult | null>(null);
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);

  // Resume Analysis handler
  const handleResumeAnalyze = async () => {
    if (!resumeFile) return alert("Please upload a PDF file");

    const formData = new FormData();
    formData.append("file", resumeFile);

    setResumeLoading(true);
    setResumeError(null);
    setResumeResult(null);

    try {
      const res = await fetch("/api/analyze-resume", { method: "POST", body: formData });
      const data = await res.json();
      if (data.error) { setResumeError(data.error); return; }
      setResumeResult(JSON.parse(cleanJSON(data.result)));
    } catch {
      setResumeError("Failed to parse AI response. Please try again.");
    } finally {
      setResumeLoading(false);
    }
  };

  // Role Match handler
  const handleRoleAnalyze = async () => {
    if (!roleFile) return alert("Please upload a PDF file");
    if (!role.trim()) return alert("Please enter a target role");

    const formData = new FormData();
    formData.append("file", roleFile);
    formData.append("role", role.trim());

    setRoleLoading(true);
    setRoleError(null);
    setRoleResult(null);

    try {
      const res = await fetch("/api/analyze-role", { method: "POST", body: formData });
      const data = await res.json();
      if (data.error) { setRoleError(data.error); return; }
      setRoleResult(JSON.parse(cleanJSON(data.result)));
    } catch {
      setRoleError("Failed to parse AI response. Please try again.");
    } finally {
      setRoleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-yellow-50 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto w-full">

        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
            ResumeIQ
          </h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base lg:text-lg">
            AI-powered Resume Analyzer
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-white border border-gray-200 rounded-xl p-1 mb-6 gap-1">
          <button
            onClick={() => setActiveTab("resume")}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === "resume"
                ? "bg-gray-900 text-white"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            📄 Resume Analysis
          </button>
          <button
            onClick={() => setActiveTab("role")}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              activeTab === "role"
                ? "bg-gray-900 text-white"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            🎯 Role Match
          </button>
          
        </div>

        {/* Resume Analysis Tab */}
        {activeTab === "resume" && (
          <>
            <UploadCard
              file={resumeFile}
              loading={resumeLoading}
              onFileChange={setResumeFile}
              onSubmit={handleResumeAnalyze}
              buttonLabel="Analyze Resume"
            />

            {resumeError && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                {resumeError}
              </div>
            )}

            {resumeResult && (
              <div className="mt-6 sm:mt-8">
                <ResumeAnalysis result={resumeResult} />
              </div>
            )}
          </>
        )}

        {/* Role Match Tab */}
        {activeTab === "role" && (
          <>
            <UploadCard
              file={roleFile}
              loading={roleLoading}
              onFileChange={setRoleFile}
              onSubmit={handleRoleAnalyze}
              buttonLabel="Analyze Role Match"
            >
              {/* Role Input injected via children */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Target Role
                </label>
                <input
                  type="text"
                  placeholder="e.g. Backend Developer, Data Scientist..."
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-300 text-gray-800 placeholder-gray-400"
                />
                <p className="text-xs text-gray-400 mt-1.5">
                  Enter the role you are targeting to get a skill gap analysis
                </p>
              </div>
            </UploadCard>

            {roleError && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                {roleError}
              </div>
            )}

            {roleResult && (
              <div className="mt-6 sm:mt-8">
                <RoleMatch result={roleResult} role={role} />
              </div>
            )}
          </>
        )}

      </div>
    </main>
  );
}