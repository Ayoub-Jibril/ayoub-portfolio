import Link from "next/link";

export const metadata = {
  title: "Sensor-Driven Autonomous Robot | Ayoub Said",
  description:
    "Case study for Ayoub Said's HCS12 assembly-based autonomous robot guidance project.",
};

const highlights = [
  "Built an autonomous robot guidance program in assembly for the HCS12 / 9S32C platform.",
  "Implemented a state-driven navigation system with states for start, forward motion, reverse, right turn, left turn, return, and standby.",
  "Integrated sensor readings, motor control, LCD output, and threshold-based path detection into one embedded control loop.",
];

const sections = [
  {
    title: "Project Goal",
    description:
      "The project focused on guiding an autonomous robot through path-based navigation using low-level assembly programming, real-time sensor input, and deterministic state transitions.",
  },
  {
    title: "Control Architecture",
    description:
      "The code is organized around a dispatcher and multiple robot states such as START, FWD, REV, RT_TRN, LT_TRN, RETURN, and STANDBY, creating a structured finite-state-machine style control system.",
  },
  {
    title: "Hardware Interaction",
    description:
      "The robot uses sensor thresholds, motor direction routines, and display updates to coordinate movement. The assembly source also includes LCD control, analog-digital initialization, timer setup, and motor commands for both port and starboard sides.",
  },
  {
    title: "Why It Stands Out",
    description:
      "This project demonstrates low-level embedded programming, real-time control logic, and hardware-aware debugging in a way that is very different from high-level application development.",
  },
];

export default function AutonomousRobotProjectPage() {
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
                Embedded Control Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Sensor-Driven Autonomous Robot
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                An assembly-language robot guidance project built for the HCS12
                platform, combining sensor interpretation, state-based
                navigation, motor control, and real-time embedded feedback.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/reports/coe538-autonomous-robot.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Open Final Report
              </a>
              <a
                href="/autonomous-robot-source"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Open Source Folder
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
              Low-level robot navigation built around sensors and state control.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              The project uses assembly to coordinate robot movement through a
              repeating control loop that reads sensors, updates the display,
              dispatches the current state, and adjusts movement behavior in
              real time.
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
                This project stands out through low-level control logic:
                thresholds, motor routines, sensor interpretation, LCD output,
                and explicit state transitions written directly in assembly.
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

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Technologies
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 px-4 py-2">
              Assembly
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              HCS12 / 9S32C
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Embedded Control
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Sensor Thresholds
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              LCD Interface
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Motor Control
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              State Machine Logic
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

