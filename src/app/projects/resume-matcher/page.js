import Link from "next/link";

export const metadata = {
  title: "AI Resume Matcher | Ayoub Said",
  description:
    "Case study for Ayoub Said's AI Resume Matcher project built with Python and Streamlit.",
};

const highlights = [
  "Built a resume-matching tool that compares resume text against job descriptions and generates a percentage match.",
  "Used TF-IDF vectorization and cosine similarity to quantify overlap between candidate skills and job requirements.",
  "Focused on making resume tailoring faster and more practical through a simple text-based workflow.",
];

const sections = [
  {
    title: "Problem",
    description:
      "Job applicants often struggle to understand how well their resume aligns with a specific posting. This project helps quantify that alignment using text similarity.",
  },
  {
    title: "Approach",
    description:
      "The original Python version uses Streamlit for the interface and scikit-learn for TF-IDF vectorization and cosine similarity, turning text inputs into a measurable match score.",
  },
  {
    title: "Browser Demo",
    description:
      "The portfolio includes a browser version of the idea so visitors can paste their own resume and job text directly into the site and see a live match score.",
  },
  {
    title: "Why It Matters",
    description:
      "This project combines practical AI concepts with a real user problem, making it a strong example of applied machine learning rather than theory alone.",
  },
];

export default function ResumeMatcherProjectPage() {
  return (
    <main className="px-6 py-6 text-white md:px-10 md:py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-8">
            <Link
              href="/"
              className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Back to Portfolio
            </Link>

            <div className="flex flex-col gap-5">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                AI Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                AI Resume Matcher
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                A resume-analysis project built to compare candidate resumes
                with job descriptions using text vectorization and cosine
                similarity, helping users evaluate how well they align with a
                role.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/demo/resume-matcher-live"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Try Live Demo
              </a>
              <a
                href="https://www.github.com/Ayoub-Jibril"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                View GitHub
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Overview
            </p>
            <h2 className="section-heading mt-4 text-3xl font-semibold md:text-5xl">
              Resume analysis built around applied text similarity.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              This project turns a common job-search problem into a simple AI
              workflow: compare two pieces of text, measure overlap, and present
              a result that helps users tailor resumes more effectively.
            </p>

            <div className="mt-8 grid gap-4">
              {highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="text-base leading-7 text-slate-300">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel flex min-h-[24rem] items-end rounded-[2rem] p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
                Project Focus
              </p>
              <p className="mt-4 max-w-sm text-base leading-7 text-slate-300">
                The strength of this project is its practical utility: using AI
                ideas like TF-IDF and cosine similarity to solve a real resume
                tailoring problem in a simple, understandable way.
              </p>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            System Breakdown
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="text-2xl font-semibold text-white">
                  {section.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-300">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
