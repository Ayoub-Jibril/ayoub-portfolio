import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "ARM Cortex-M3 Multimedia System | Ayoub Said",
  description:
    "Case study for Ayoub Said's Embedded Multimedia System on ARM Cortex-M3 project.",
};

const features = [
  "Integrated LCD graphics, joystick input, and USB audio peripherals on LPC1768 hardware.",
  "Designed a finite-state-machine architecture to manage multiple application modes cleanly.",
  "Built an embedded interface that supports multimedia behavior and responsive user interaction.",
];

const systemSections = [
  {
    title: "Project Goal",
    description:
      "The objective was to build an embedded multimedia system on an ARM Cortex-M3 platform that could coordinate multiple peripherals and user interactions inside one structured application.",
  },
  {
    title: "Hardware + Tools",
    description:
      "The project used an LPC1768 ARM Cortex-M3 microcontroller, C, and Keil uVision. It also integrated LCD output, joystick controls, and USB audio hardware.",
  },
  {
    title: "Architecture",
    description:
      "A finite-state-machine design kept the application modular and deterministic, making it easier to switch between modes such as gallery, audio, and interactive features.",
  },
  {
    title: "Why It Matters",
    description:
      "This project shows embedded systems thinking beyond simple sensor code. It combines firmware, hardware integration, state-driven control, and user-facing behavior in one build.",
  },
];

export default function ArmCortexProjectPage() {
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
                Embedded Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Embedded Multimedia System on ARM Cortex-M3
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                An embedded firmware project built on the LPC1768 platform using
                C and Keil uVision, combining LCD graphics, joystick input, USB
                audio, and a finite-state-machine architecture into a structured
                multimedia experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/reports/arm-cortex-m3-report.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Open Full Report
              </a>
              <a
                href="#overview"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Read Overview
              </a>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div id="overview" className="glass-panel rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Overview
            </p>
            <h2 className="section-heading mt-4 text-3xl font-semibold md:text-5xl">
              A report-style project page, but designed for the web.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              Instead of showing only a PDF, this page turns the project into a
              recruiter-friendly case study. It keeps the technical depth while
              making the story easier to scan, understand, and remember.
            </p>

            <div className="mt-8 grid gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5"
                >
                  <p className="text-base leading-7 text-slate-300">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-5">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
              <Image
                src="/images/projects/LCD.jpg"
                alt="LCD display from the ARM Cortex-M3 multimedia system project"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="mt-4">
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">
                Project Visual
              </p>
              <p className="mt-3 max-w-sm text-base leading-7 text-slate-300">
                The display image reinforces the project&apos;s hands-on embedded
                systems focus and highlights the user-facing side of the build.
              </p>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            System Breakdown
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {systemSections.map((section) => (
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

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Technologies
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 px-4 py-2">
              C
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              ARM Cortex-M3
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              LPC1768
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Keil uVision
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              LCD Graphics
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              USB Audio
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Finite State Machine
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

