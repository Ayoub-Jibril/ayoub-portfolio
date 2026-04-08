"use client";

import Link from "next/link";
import { useState } from "react";

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1);
}

function buildFrequencyMap(tokens) {
  const map = new Map();
  tokens.forEach((token) => {
    map.set(token, (map.get(token) || 0) + 1);
  });
  return map;
}

function cosineSimilarity(resumeText, jobText) {
  const resumeTokens = tokenize(resumeText);
  const jobTokens = tokenize(jobText);

  if (!resumeTokens.length || !jobTokens.length) {
    return 0;
  }

  const resumeMap = buildFrequencyMap(resumeTokens);
  const jobMap = buildFrequencyMap(jobTokens);
  const vocabulary = new Set([...resumeMap.keys(), ...jobMap.keys()]);

  let dotProduct = 0;
  let resumeMagnitude = 0;
  let jobMagnitude = 0;

  vocabulary.forEach((term) => {
    const resumeValue = resumeMap.get(term) || 0;
    const jobValue = jobMap.get(term) || 0;

    dotProduct += resumeValue * jobValue;
    resumeMagnitude += resumeValue * resumeValue;
    jobMagnitude += jobValue * jobValue;
  });

  if (!resumeMagnitude || !jobMagnitude) {
    return 0;
  }

  return dotProduct / (Math.sqrt(resumeMagnitude) * Math.sqrt(jobMagnitude));
}

export default function ResumeMatcherLivePage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState(
    "Paste a resume and job description, then calculate the match."
  );

  function handleCalculate() {
    if (!resume.trim() || !jobDescription.trim()) {
      setScore(null);
      setFeedback("Please paste both a resume and a job description.");
      return;
    }

    const nextScore =
      Math.round(cosineSimilarity(resume, jobDescription) * 10000) / 100;

    setScore(nextScore);

    if (nextScore >= 80) {
      setFeedback(
        "Strong match. The resume aligns well with the job description."
      );
    } else if (nextScore >= 60) {
      setFeedback(
        "Moderate match. There is overlap, but tailoring keywords and experience could improve the score."
      );
    } else {
      setFeedback(
        "Low match. Adding more relevant skills, tools, and keywords would likely improve alignment."
      );
    }
  }

  return (
    <main className="px-6 py-6 text-white md:px-10 md:py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-5">
            <Link
              href="/projects/resume-matcher"
              className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Back to Resume Matcher Project
            </Link>

            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Browser Demo
            </p>
            <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              Try the resume matcher in the browser.
            </h1>
            <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
              This demo mirrors the core idea of the original Streamlit tool:
              compare resume text against a job description and generate an
              instant match score based on text similarity.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Inputs
            </p>
            <div className="mt-6 grid gap-5">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-300">Resume</span>
                <textarea
                  value={resume}
                  onChange={(event) => setResume(event.target.value)}
                  className="min-h-64 rounded-[1.5rem] border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-7 text-white outline-none transition focus:border-amber-300/40"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-300">
                  Job Description
                </span>
                <textarea
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                  className="min-h-64 rounded-[1.5rem] border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-7 text-white outline-none transition focus:border-amber-300/40"
                />
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCalculate}
                  className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  Calculate Match
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setResume("");
                    setJobDescription("");
                    setScore(null);
                    setFeedback(
                      "Paste a resume and job description, then calculate the match."
                    );
                  }}
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Clear Inputs
                </button>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Result
            </p>

            <div className="mt-6 rounded-[1.75rem] border border-amber-300/16 bg-gradient-to-br from-amber-400/[0.06] via-white/[0.02] to-transparent p-6">
              <p className="text-sm text-slate-400">Match Score</p>
              <p className="mt-3 text-5xl font-semibold text-white">
                {score === null ? "--" : `${score}%`}
              </p>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-slate-400">Assessment</p>
              <p className="mt-3 text-base leading-7 text-slate-300">
                {feedback}
              </p>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-slate-400">How it works</p>
              <p className="mt-3 text-base leading-7 text-slate-300">
                This browser version tokenizes both text inputs, builds word
                frequency vectors, and computes cosine similarity to estimate
                resume-job alignment.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
