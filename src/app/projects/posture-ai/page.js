import Link from "next/link";

export const metadata = {
  title: "Posture AI Application | Ayoub Said",
  description:
    "Case study for Ayoub Said's Posture-Correction AI Application using Python, Mediapipe, and OpenCV.",
};

const highlights = [
  "Built a real-time posture monitoring system using webcam input, Mediapipe pose landmarks, and OpenCV overlays.",
  "Designed the demo flow around calibration, live visual feedback, and posture deviation detection.",
  "Focused on making machine-learning-assisted posture analysis understandable and useful in real time.",
];

const sections = [
  {
    title: "Problem",
    description:
      "Many people spend hours sitting at a desk without noticing poor posture. The project explores how pose estimation can help detect posture changes and provide immediate visual feedback.",
  },
  {
    title: "Approach",
    description:
      "The application uses a webcam feed, extracts body landmarks with Mediapipe, and evaluates posture by comparing body alignment against a calibrated neutral position.",
  },
  {
    title: "Demo Design",
    description:
      "For the portfolio demo, the workflow was simplified to calibration, posture detection, live status labels, and screenshot capture so the project can be shown clearly in a short recording.",
  },
  {
    title: "Why It Matters",
    description:
      "This project combines computer vision, human-centered feedback, and practical implementation, making it a strong example of applied AI rather than theory alone.",
  },
];

export default function PostureAiProjectPage() {
  return (
    <main className="px-6 py-6 text-white md:px-10 md:py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="absolute left-[-4rem] top-[-3rem] h-36 w-36 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="absolute right-0 top-8 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl" />

          <div className="relative flex flex-col gap-8">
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
                Posture-Correction AI Application
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                A computer-vision-based posture monitoring project built with
                Python, Mediapipe, and OpenCV to track body alignment and give
                real-time ergonomic feedback.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/demo/posture-live"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Try Live Demo
              </a>
              <a
                href="#demo"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Demo Guide
              </a>
              <a
                href="https://www.github.com/Ayoub-Jibril"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                View GitHub Profile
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
              A cleaner story for a real-time AI demo.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              This page turns the posture project into a portfolio-ready case
              study. It highlights the technical approach, the user experience,
              and the demo strategy in a way that is easier for employers to
              scan quickly.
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
                Project Visual
              </p>
              <p className="mt-4 max-w-sm text-base leading-7 text-slate-300">
                The live webcam demo turns this project into an interactive
                browser experience built around posture tracking and real-time
                visual feedback.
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

        <section id="demo" className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Demo Setup
          </p>
          <div className="mt-6 rounded-[1.5rem] border border-amber-300/20 bg-amber-400/8 p-5">
            <p className="text-base leading-7 text-slate-200">
              Your portfolio now includes a browser demo built with webcam
              access and web-based pose detection. The original Python version
              still matters because it shows the core project implementation and
              your local computer vision workflow.
            </p>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-semibold text-white">Try in Browser</h3>
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-7 text-slate-300">
                <p>Open the live demo page and allow camera access.</p>
                <p className="mt-3 font-semibold text-white">
                  1. Start Camera
                </p>
                <p className="font-semibold text-white">2. Calibrate</p>
                <p className="font-semibold text-white">
                  3. Test posture feedback
                </p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-2xl font-semibold text-white">Local Python Demo</h3>
              <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm leading-7 text-slate-300">
                <code>
                  cd demo/posture-ai
                  <br />
                  pip install opencv-python mediapipe
                  <br />
                  python posture_demo.py
                </code>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6 md:col-span-2">
              <h3 className="text-2xl font-semibold text-white">Recording Flow</h3>
              <ul className="mt-4 space-y-3 text-base leading-7 text-slate-300">
                <li>Press `C` to calibrate while sitting upright.</li>
                <li>Lean forward to trigger visible posture feedback.</li>
                <li>Return to neutral posture to show recovery.</li>
                <li>Press `S` to save a clean screenshot for the portfolio.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

