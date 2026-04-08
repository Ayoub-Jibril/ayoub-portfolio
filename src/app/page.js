export default function Home() {
  return (
    <main className="px-6 py-6 text-white md:px-10 md:py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="glass-panel flex items-center justify-between rounded-full px-5 py-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-amber-300">
              Ayoub Said
            </p>
          </div>

          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#projects" className="transition hover:text-white">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-white">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>
        </header>

        <section className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-12 md:px-12 md:py-16">
          <div className="absolute left-[-5rem] top-[-4rem] h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
          <div className="absolute right-0 top-10 h-56 w-56 rounded-full bg-yellow-700/12 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:items-end">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                  Portfolio
                </span>
              </div>

              <div className="flex flex-col gap-5">
                <h1 className="section-heading max-w-4xl text-5xl font-semibold leading-[0.95] md:text-7xl">
                  Building modern software and engineering projects that look as
                  strong as they perform.
                </h1>

                <p className="section-copy max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                  I am Ayoub Said, a Computer Engineering student focused on
                  software, systems, and practical technical work. This
                  portfolio showcases projects, skills, and experience in a way
                  that feels sharp, modern, and memorable.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  Explore Projects
                </a>

                <a
                  href="#experience"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  View Experience
                </a>

                <a
                  href="#contact"
                  className="rounded-full border border-white/15 bg-transparent px-6 py-3 font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-white"
                >
                  Let&apos;s Connect
                </a>

                <a
                  href="https://www.github.com/Ayoub-Jibril"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/ayoub-said"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[1.75rem] border border-amber-300/12 bg-[rgba(30,22,16,0.82)] p-6 shadow-xl shadow-black/20">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  Quick Profile
                </p>

                <div className="mt-5 grid gap-4">
                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Focus
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Software + Hardware Engineering
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-300/15 bg-amber-400/[0.05] p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">
                      Currently Seeking
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">
                      Internship and Co-op Opportunities
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                      Especially roles across software engineering, embedded
                      systems, and technical product development.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Strength
                    </p>
                    <p className="mt-2 text-base font-medium leading-7 text-white">
                      Building practical engineering projects and turning
                      technical ideas into working systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="glass-panel rounded-[2rem] p-8 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                Experience
              </p>
              <h2 className="section-heading mt-4 text-3xl font-semibold md:text-5xl">
                Real experience building systems in team and startup
                environments.
              </h2>
              <p className="section-copy mt-4 text-base leading-8 text-slate-300">
                My experience spans early-stage software development and
                collaborative control and embedded systems work, with an
                emphasis on practical implementation and technical ownership.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-[1.75rem] border border-amber-300/16 bg-gradient-to-br from-amber-400/[0.06] via-white/[0.02] to-transparent p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.25em] text-amber-200">
                  Current Role
                </p>
                <span className="rounded-full border border-amber-300/20 bg-amber-400/[0.08] px-3 py-1 text-xs font-semibold text-amber-100">
                  Jan 2026 - Present
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-white">
                Software Developer
              </h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-400">
                ClearAE
              </p>

              <ul className="mt-5 space-y-3 text-base leading-7 text-slate-300">
                <li>
                  Building backend architecture from scratch for an early-stage
                  health-tech startup using Python and Git.
                </li>
                <li>
                  Implementing scalable rule-based validation logic to support
                  compliance-focused decision systems.
                </li>
                <li>
                  Developing modular data models and automated detection
                  workflows in collaboration with the founding team.
                </li>
              </ul>
            </article>

            <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.25em] text-amber-200">
                  Team Experience
                </p>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-slate-300">
                  Feb 2025 - May 2025
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold text-white">
                Control &amp; Embedded Systems Developer
              </h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-400">
                TMAV (Toronto Metropolitan Aerial Vehicles)
              </p>

              <ul className="mt-5 space-y-3 text-base leading-7 text-slate-300">
                <li>
                  Collaborated with a team of 15+ control systems engineers on
                  autonomous drone flight development.
                </li>
                <li>
                  Worked on control and embedded systems tasks with a focus on
                  fire-detection-related functionality.
                </li>
                <li>
                  Contributed to team-based engineering work involving
                  algorithm design, implementation, and testing.
                </li>
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="glass-panel rounded-[2rem] p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Projects
          </p>
          <h2 className="section-heading mt-4 text-3xl font-semibold md:text-5xl">
            A portfolio of software, AI, embedded, and systems work.
          </h2>
          <p className="section-copy mt-4 max-w-3xl text-base leading-8 text-slate-300">
            Each project highlights a different side of how I build: applied AI,
            browser demos, embedded firmware, digital design, Java systems, and
            low-level control logic.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <article className="rounded-[1.75rem] border border-amber-300/20 bg-gradient-to-br from-amber-400/8 via-white/[0.02] to-yellow-500/8 p-6 lg:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                    Selected Project
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold text-white">
                    Posture-Correction AI Application
                  </h3>
                </div>
                <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                  AI
                </span>
              </div>
              <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">
                Built a real-time posture correction system using Mediapipe and
                OpenCV to track body landmarks, measure posture against
                ergonomic thresholds, and deliver interactive browser-based
                feedback.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Python
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Mediapipe
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  OpenCV
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Browser Demo
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/projects/posture-ai"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/demo/posture-live"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Try Live Demo
                </a>
              </div>
            </article>

            <article className="rounded-[1.75rem] border border-amber-300/14 bg-gradient-to-br from-amber-400/[0.05] via-white/[0.02] to-transparent p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                Selected Project
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Embedded Multimedia System on ARM Cortex-M3
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Embedded firmware on LPC1768 using C and Keil uVision with LCD
                graphics, joystick input, USB audio, and FSM-based control.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 px-3 py-1">
                  C
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  ARM Cortex-M3
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  LPC1768
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  FSM Design
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/arm-cortex-m3"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Case Study
                </a>
              </div>
            </article>

            <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
                Selected Project
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                AI Resume Matcher
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Resume-matching web app using TF-IDF vectorization and cosine
                similarity to compare resumes against job descriptions.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Python
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  Streamlit
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  scikit-learn
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1">
                  PyMuPDF
                </span>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/resume-matcher"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/demo/resume-matcher-live"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Demo
                </a>
              </div>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                FPGA-Driven VHDL CPU with ALU Control
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Designed a simple processor in VHDL with an ALU, Mealy FSM, and
                4:16 decoder to execute logic operations and display results on
                a seven-segment display.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/vhdl-cpu"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/reports/vhdl-cpu-report.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open Report PDF
                </a>
              </div>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                Amplifier Design Project
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                An electrical design project focused on analog circuit behavior,
                waveform analysis, and validation through simulation and real
                oscilloscope measurements.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/amplifier-design"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/reports/amplifier-design-project.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open Report PDF
                </a>
              </div>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                Embedded RFID/NFC Scanner
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Designed and built an Arduino-based RFID and NFC scanner with
                an RC522 module and OLED display for real-time output, showing
                hands-on hardware and software integration.
              </p>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                Java-Based Banking System
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Built a Java banking system around account creation, deposits,
                withdrawals, bank-level account management, and validation
                rules using object-oriented class design.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/bank-accounts"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/bank-accounts-source"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open Source Folder
                </a>
              </div>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                FPGA VGA Video Game
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                A hardware-oriented video game project built with VHDL and VGA
                output, highlighting digital logic design, controller inputs,
                and interactive display behavior.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/simple-video-game"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/reports/coe758-project2.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open Report PDF
                </a>
              </div>
            </article>

            <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">
                Sensor-Driven Autonomous Robot
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Programmed an HCS12-based autonomous robot in assembly to
                navigate mazes using sensors, intersection logic, motor control,
                and adaptive decision-making.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="/projects/autonomous-robot"
                  className="rounded-full bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  View Case Study
                </a>
                <a
                  href="/reports/coe538-autonomous-robot.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Open Report PDF
                </a>
              </div>
            </article>

          </div>
        </section>

        <section
          id="contact"
          className="glass-panel rounded-[2rem] px-8 py-10 md:px-10"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            Contact
          </p>
          <h2 className="section-heading mt-4 max-w-3xl text-3xl font-semibold md:text-5xl">
            Open to internships, co-op roles, and engineering opportunities.
          </h2>
          <p className="section-copy mt-4 max-w-2xl text-base leading-8 text-slate-300">
            You can explore my work, view my background, and reach me through
            the links below. This portfolio highlights software, embedded
            systems, AI, and engineering-focused project work.
          </p>

          <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/[0.03] px-5 py-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
              Email
            </p>
            <a
              href="mailto:Ayoub.j.said@torontomu.ca"
              className="mt-2 block text-lg font-semibold text-white transition hover:text-amber-200"
            >
              Ayoub.j.said@torontomu.ca
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.github.com/Ayoub-Jibril"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              View GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ayoub-said"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              View LinkedIn
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

