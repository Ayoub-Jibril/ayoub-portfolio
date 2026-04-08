import Link from "next/link";

export const metadata = {
  title: "VHDL CPU with ALU Control | Ayoub Said",
  description:
    "Case study for Ayoub Said's FPGA-driven VHDL CPU with ALU control project.",
};

const highlights = [
  "Designed a simple processor in VHDL with integrated ALU behavior and display output.",
  "Used a Mealy finite state machine and a 4:16 decoder to coordinate processor control.",
  "Built the system to execute arithmetic and Boolean-style operations with flexible ALU selection.",
];

const breakdown = [
  {
    title: "Design Objective",
    description:
      "The project goal was to build a simple processor/CPU in VHDL and demonstrate structured digital design using ALU control logic, state machines, and output display integration.",
  },
  {
    title: "Core Components",
    description:
      "The design combined an arithmetic logic unit, control logic, microcode-oriented operation selection, and seven-segment display output to verify processor behavior.",
  },
  {
    title: "Control Strategy",
    description:
      "A Mealy FSM and 4:16 decoder were used to manage operation flow and enable multiple processor functions, improving flexibility and logical organization.",
  },
  {
    title: "Why This Project Stands Out",
    description:
      "This project demonstrates strong digital logic fundamentals through VHDL design, processor-style thinking, and control architecture implementation on FPGA tooling.",
  },
];

export default function VhdlCpuProjectPage() {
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
                FPGA / Digital Design Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                FPGA-Driven VHDL CPU with ALU Control
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                A digital design project focused on building a simple CPU in
                VHDL, integrating ALU logic, control flow, and display output
                through structured hardware design principles.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/reports/vhdl-cpu-report.pdf"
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
              Hardware design explained like a clean case study.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              This page turns your VHDL lab report into a portfolio-ready
              project story. It keeps the technical content but presents it in
              a cleaner format for employers who want to understand what you
              built and how you approached the design.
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
                A digital design visual such as a waveform, block diagram, or
                schematic would complement the processor architecture and ALU
                control concepts shown in this project.
              </p>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            System Breakdown
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {breakdown.map((section) => (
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
              VHDL
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Quartus
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              FPGA
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              ALU Design
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Mealy FSM
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              4:16 Decoder
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Seven-Segment Display
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

