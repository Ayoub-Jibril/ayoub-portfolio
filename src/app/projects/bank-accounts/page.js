import Link from "next/link";

export const metadata = {
  title: "Bank Accounts System | Ayoub Said",
  description:
    "Case study for Ayoub Said's Java bank accounts project focused on account and bank management logic.",
};

const highlights = [
  "Built a Java-based banking system around account creation, deposits, withdrawals, and bank-level account management.",
  "Structured the logic using separate Account and Bank classes to model object-oriented design clearly.",
  "Used validation logic to prevent invalid deposits, over-withdrawal, and duplicate account-number conflicts.",
];

const sections = [
  {
    title: "Project Goal",
    description:
      "The project was designed to model core banking operations in Java while reinforcing object-oriented programming fundamentals such as encapsulation, class design, and method-based state updates.",
  },
  {
    title: "Core Classes",
    description:
      "The Account class manages customer name, account number, and balance, while the Bank class manages collections of accounts and enforces account-number uniqueness.",
  },
  {
    title: "Key Behaviors",
    description:
      "The system supports deposits, withdrawals, balance tracking, account registration, and duplicate-account detection. It also includes main driver classes to test and demonstrate the behavior of the system.",
  },
  {
    title: "Why It Matters",
    description:
      "This project shows practical Java problem-solving through clean business logic, state validation, and object-oriented modeling rather than just interface-level programming.",
  },
];

export default function BankAccountsProjectPage() {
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
                Java Case Study
              </p>
              <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
                Bank Accounts System
              </h1>
              <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
                A Java project focused on bank and account management logic,
                combining object-oriented design with validation rules for
                deposits, withdrawals, and account registration.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/bank-accounts-source"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Open Source Folder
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
              Banking logic built with clean Java class design.
            </h2>
            <p className="section-copy mt-4 text-base leading-8 text-slate-300">
              This project demonstrates object-oriented Java fundamentals
              through a simple but structured banking system. It focuses on core
              logic, class relationships, and safe handling of account state.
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
                The strength of this project is in its logic and object-oriented
                structure: accounts, bank management, validation rules, and
                driver code that shows the system working end to end.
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
              Java
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Object-Oriented Design
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Account Logic
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              Validation Rules
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2">
              NetBeans Project
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}

