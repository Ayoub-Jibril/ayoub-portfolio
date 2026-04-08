import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Amplifier Design Project | Ayoub Said",
  description:
    "Case study for Ayoub Said's electrical design project involving circuit design, simulation, and measured waveforms.",
};

const highlights = [
  "Designed and analyzed an electrical circuit project using both simulated and measured waveforms.",
  "Compared expected signal behavior with oscilloscope results to validate the design experimentally.",
  "Showcases analog design thinking, waveform analysis, and hardware verification alongside software and embedded work.",
];

const sections = [
  {
    title: "Design Focus",
    description:
      "This project emphasizes analog and electrical design through circuit behavior, waveform analysis, and practical measurement rather than software-only implementation.",
  },
  {
    title: "Engineering Workflow",
    description:
      "The work combines design calculations, simulation, and physical testing, which is a strong example of end-to-end engineering validation.",
  },
  {
    title: "Measured Results",
    description:
      "The oscilloscope and waveform captures show the design being evaluated in practice, helping connect theory with real hardware behavior.",
  },
  {
    title: "Why It Matters",
    description:
      "This project adds electrical design depth to the portfolio and shows that your work spans software, embedded systems, digital logic, and analog circuit analysis.",
  },
];

export default function AmplifierDesignProjectPage() {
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
                Electrical Design Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Amplifier Design Project
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                An electrical design project centered on analog circuit
                behavior, waveform analysis, and validation through simulation
                and real hardware measurements.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/reports/amplifier-design-project.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Open Project Report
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

        <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div id="overview" className="glass-panel rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Overview
            </p>
            <h2 className="section-heading mt-4 text-3xl font-semibold md:text-5xl">
              Analog design supported by simulation and measurement.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              This project strengthens the portfolio by showing practical
              electrical engineering work: analyzing waveforms, comparing
              expected and measured results, and using instrumentation to verify
              circuit behavior.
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

          <div className="grid gap-5">
            <div className="glass-panel overflow-hidden rounded-[2rem] p-4">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <Image
                  src="/images/projects/ELE.jpg"
                  alt="Oscilloscope capture from the electrical design project"
                  width={1200}
                  height={1000}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>

            <div className="glass-panel overflow-hidden rounded-[2rem] p-4">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
                <Image
                  src="/images/projects/ELE2.png"
                  alt="Waveform screenshot from the electrical design project"
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Project Breakdown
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

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Technologies
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 px-4 py-2">
              Circuit Design
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Oscilloscope
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Waveform Analysis
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Analog Electronics
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Testing & Validation
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

