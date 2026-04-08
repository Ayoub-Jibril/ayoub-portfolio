import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "FPGA VGA Video Game | Ayoub Said",
  description:
    "Case study page for Ayoub Said's FPGA VGA video game project and supporting course reports.",
};

const highlights = [
  "Built a hardware-driven video game project in VHDL with VGA output and controller-style input signals.",
  "Used digital design concepts to drive horizontal and vertical VGA synchronization along with RGB color outputs.",
  "Shows FPGA and hardware-description-language experience through a project that combines interaction, display logic, and testbench-based verification.",
];

const sections = [
  {
    title: "Project Direction",
    description:
      "This project highlights digital hardware design through an interactive game implemented with VHDL and VGA display logic rather than a traditional software-only game stack.",
  },
  {
    title: "What Employers Can See",
    description:
      "The project demonstrates hardware programming, signal-level thinking, display timing, controller inputs, and logic verification through a visual and interactive system.",
  },
  {
    title: "Documentation",
    description:
      "Both linked PDFs are included so recruiters, instructors, or teammates can open the original reports and review the project in more technical detail.",
  },
  {
    title: "Project Presentation",
    description:
      "The project visual helps communicate that this is a real VGA-based game build with hardware-level outputs, not just a written report.",
  },
];

export default function SimpleVideoGameProjectPage() {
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
                Digital Systems Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                FPGA VGA Video Game
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                A hardware-oriented video game project built around VHDL, VGA
                display output, and digital logic design. The linked reports
                document the system while this page presents it as a polished
                portfolio case study.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/reports/coe758-project2.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Open Main Report
              </a>
              <a
                href="/reports/simple-video-game-report.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Open Supporting PDF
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
              A game project built through hardware design and VGA output.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              The VHDL testbench and report materials show a game design built
              around VGA synchronization signals, RGB output channels, clocked
              logic, and player input signals. This makes it a strong example
              of digital systems engineering in a more interactive format.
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

          <div className="glass-panel rounded-[2rem] p-5">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
              <Image
                src="/images/projects/758.jpeg"
                alt="Visual from the simple video game project"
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
              <p className="mt-4 max-w-sm text-base leading-7 text-slate-300">
                The gameplay image gives the project immediate visual context
                and helps communicate the VGA display aspect of the build at a
                glance.
              </p>
            </div>
          </div>
        </section>

        <section className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Breakdown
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

