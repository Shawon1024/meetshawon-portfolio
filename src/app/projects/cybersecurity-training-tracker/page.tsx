import type {
  Metadata,
} from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  Filter,
  GitBranch,
  History,
  KeyRound,
  LayoutDashboard,
  LockKeyhole,
  RotateCcw,
  Search,
  ShieldCheck,
  Table2,
  Users,
} from "lucide-react";

import Container from "../../components/Container";
import Badge from "../../components/ui/Badge";

export const metadata:
  Metadata = {
  title:
    "Cybersecurity Training and Certification Tracker",

  description:
    "A full-stack Next.js and MySQL case study demonstrating qualification compliance reporting, certification expiry, renewal history, missing-requirement detection, TiDB Cloud, and a live read-only dashboard.",

  alternates: {
    canonical:
      "/projects/cybersecurity-training-tracker",
  },

  openGraph: {
    title:
      "Cybersecurity Training and Certification Tracker",

    description:
      "Explore the database design, SQL reporting logic, renewal handling, missing-requirement detection, cloud deployment, and live interactive dashboard.",

    url:
      "/projects/cybersecurity-training-tracker",

    type:
      "article",

    images: [
      {
        url:
          "/projects/cybersecurity-training-tracker/dashboard-renewal-demo.png",

        width:
          1600,

        height:
          900,

        alt:
          "Cybersecurity Training and Certification Tracker dashboard",
      },
    ],
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Cybersecurity Training and Certification Tracker",

    description:
      "A Next.js and MySQL qualification-compliance dashboard with date-sensitive SQL reporting and credential-history preservation.",

    images: [
      "/projects/cybersecurity-training-tracker/dashboard-renewal-demo.png",
    ],
  },
};

const technologies = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "MySQL",
  "TiDB Cloud",
  "Vercel",
  "Parameterized SQL",
];

const projectFacts = [
  {
    label:
      "Status",

    value:
      "Completed and live",
  },

  {
    label:
      "Demo employees",

    value:
      "7 fictional staff",
  },

  {
    label:
      "Requirements",

    value:
      "10 qualification requirements",
  },

  {
    label:
      "Baseline date",

    value:
      "8 December 2026",
  },
];

const objectives = [
  "Model employee roles, qualification requirements, awards, expiries, and renewals in a relational database",
  "Report every required qualification even when an employee has never earned it",
  "Preserve complete credential history instead of overwriting previous awards",
  "Classify each requirement against a selectable reporting date",
  "Present the SQL results through a responsive and accessible dashboard",
  "Deploy a public demonstration without exposing administrative database credentials",
];

const dashboardFeatures = [
  {
    icon:
      LayoutDashboard,

    title:
      "Status overview",

    description:
      "Four interactive cards summarise Current, Expiring soon, Expired, and Missing requirements and act as dashboard filters.",
  },

  {
    icon:
      Search,

    title:
      "Employee search",

    description:
      "The results can be narrowed by employee name while preserving the underlying server-generated compliance report.",
  },

  {
    icon:
      Filter,

    title:
      "Qualification filtering",

    description:
      "Visitors can focus on a particular qualification and combine that selection with employee and status filters.",
  },

  {
    icon:
      History,

    title:
      "Credential history",

    description:
      "Expandable history preserves original awards and later renewals rather than replacing the earlier record.",
  },

  {
    icon:
      CalendarDays,

    title:
      "Reporting-date control",

    description:
      "Changing the date reruns the parameterised SQL report and records the selected date in the shareable URL.",
  },

  {
    icon:
      ShieldCheck,

    title:
      "Read-only hosted preview",

    description:
      "The public application connects over TLS using a database identity restricted to SELECT access.",
  },
];

const architecture = [
  {
    step:
      "01",

    title:
      "Visitor browser",

    description:
      "Visitors use the status cards, employee search, qualification selector, credential-history controls, and reporting-date picker.",
  },

  {
    step:
      "02",

    title:
      "Next.js application",

    description:
      "Server Components validate the reporting date, execute parameterised queries, combine credential history, and stream the report to the client.",
  },

  {
    step:
      "03",

    title:
      "Vercel runtime",

    description:
      "A dedicated Vercel project builds and hosts the standalone dashboard at tracker.meetshawon.com.",
  },

  {
    step:
      "04",

    title:
      "TLS database connection",

    description:
      "Server-side environment variables provide the TiDB hostname, port, database name, read-only username, and password without exposing them to the browser.",
  },

  {
    step:
      "05",

    title:
      "TiDB Cloud",

    description:
      "The hosted MySQL-compatible database stores the fictional relational dataset and executes the compliance-report queries.",
  },
];

const databaseTables = [
  {
    name:
      "roles",

    purpose:
      "Defines the fictional employee roles used to determine training requirements.",
  },

  {
    name:
      "staff",

    purpose:
      "Stores the seven fictional employees and associates each person with a role.",
  },

  {
    name:
      "qualifications",

    purpose:
      "Stores the available cybersecurity qualifications represented in the demonstration.",
  },

  {
    name:
      "role_requirements",

    purpose:
      "Creates the many-to-many relationship between roles and the qualifications they require.",
  },

  {
    name:
      "earned_credentials",

    purpose:
      "Preserves every award and renewal with its issue date and optional expiry date.",
  },
];

const securityControls = [
  {
    icon:
      KeyRound,

    title:
      "Restricted SQL identity",

    description:
      "The deployed application uses a dedicated account with SELECT access only to the cyber_training_tracker database.",
  },

  {
    icon:
      LockKeyhole,

    title:
      "Encrypted connection",

    description:
      "The Vercel runtime connects to TiDB Cloud using TLS with certificate verification enabled.",
  },

  {
    icon:
      Database,

    title:
      "Server-only credentials",

    description:
      "Database connection values are held in Vercel environment variables and are never included in client-side code.",
  },

  {
    icon:
      ShieldCheck,

    title:
      "Fictional dataset",

    description:
      "The public demonstration contains no real employee, employer, training, or compliance information.",
  },
];

const baselineResults = [
  {
    status:
      "Current",

    count:
      "3",

    colour:
      "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
  },

  {
    status:
      "Expiring soon",

    count:
      "2",

    colour:
      "border-amber-400/20 bg-amber-400/10 text-amber-200",
  },

  {
    status:
      "Expired",

    count:
      "2",

    colour:
      "border-rose-400/20 bg-rose-400/10 text-rose-200",
  },

  {
    status:
      "Missing",

    count:
      "3",

    colour:
      "border-violet-400/20 bg-violet-400/10 text-violet-200",
  },
];

const futureDevelopment = [
  "Add visitor authentication before enabling any editable demonstration data",
  "Create a separate fictional dataset for each signed-in visitor or isolated session",
  "Allow visitors to record a sample award or renewal without touching the canonical dataset",
  "Provide a one-click reset that restores the visitor dataset to its original state",
  "Add automated query, component, accessibility, and deployment checks",
];

const classificationSql = `CASE
    WHEN award_count = 0 THEN 'Missing'
    WHEN non_expiring_count > 0 THEN 'Current'
    WHEN latest_expiry < report_date THEN 'Expired'
    WHEN latest_expiry <= DATE_ADD(
        report_date,
        INTERVAL 30 DAY
    ) THEN 'Expiring soon'
    ELSE 'Current'
END AS qualification_status`;

function GitHubIcon({
  size = 18,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 4.81c1.02 0 2.05.14 3.01.41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.82.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow:
    string;

  title:
    string;

  description:
    string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-green-400">
        {
          eyebrow
        }
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
        {
          title
        }
      </h2>

      <p className="mt-5 leading-8 text-gray-400">
        {
          description
        }
      </p>
    </div>
  );
}

export default function CybersecurityTrainingTrackerPage() {
  return (
    <main>
      <section className="px-6 pb-16 pt-16 md:pb-20 md:pt-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-green-400"
            >
              <ArrowLeft
                size={
                  16
                }
                aria-hidden="true"
              />

              Back to Projects
            </Link>

            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                    Completed
                  </span>

                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                    Live interactive demo
                  </span>
                </div>

                <p className="mt-7 text-sm font-semibold uppercase tracking-[0.24em] text-green-400">
                  Database and application case study
                </p>

                <h1 className="mt-4 max-w-5xl text-4xl font-bold leading-tight text-white md:text-6xl">
                  Cybersecurity Training and Certification Tracker
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">
                  A full-stack compliance dashboard that identifies which
                  cybersecurity qualifications employees require, which ones
                  they have earned, and which requirements are current,
                  expiring, expired, or missing.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {technologies.map(
                    (
                      technology,
                    ) => (
                      <Badge
                        key={
                          technology
                        }
                      >
                        {
                          technology
                        }
                      </Badge>
                    ),
                  )}
                </div>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="https://tracker.meetshawon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-semibold text-black transition hover:bg-green-400"
                  >
                    Launch Demo

                    <ExternalLink
                      size={
                        17
                      }
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="https://github.com/Shawon1024/cyber-training-tracker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 font-semibold text-white transition hover:border-green-400/30 hover:bg-green-400/10 hover:text-green-200"
                  >
                    <GitHubIcon />

                    View Source
                  </Link>

                  <Link
                    href="https://github.com/Shawon1024/cyber-training-tracker#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-semibold text-gray-300 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    <FileText
                      size={
                        18
                      }
                      aria-hidden="true"
                    />

                    Setup Documentation
                  </Link>
                </div>
              </div>

              <aside className="rounded-3xl border border-white/10 bg-[var(--surface)]/70 p-6 shadow-2xl shadow-black/20">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Project summary
                </p>

                <dl className="mt-5 space-y-4">
                  {projectFacts.map(
                    (
                      fact,
                    ) => (
                      <div
                        key={
                          fact.label
                        }
                        className="border-b border-white/10 pb-4 last:border-0 last:pb-0"
                      >
                        <dt className="text-sm text-gray-500">
                          {
                            fact.label
                          }
                        </dt>

                        <dd className="mt-1 font-medium text-white">
                          {
                            fact.value
                          }
                        </dd>
                      </div>
                    ),
                  )}
                </dl>
              </aside>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-black/10 py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface)]/70 p-3 shadow-2xl shadow-black/20 md:p-5">
              <Image
                src="/projects/cybersecurity-training-tracker/dashboard-renewal-demo.png"
                alt="Cybersecurity Training Tracker showing Daniel Roy's current renewed qualification"
                width={
                  1600
                }
                height={
                  900
                }
                priority
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="h-auto w-full rounded-2xl"
              />
            </div>

            <p className="mt-4 text-center text-sm leading-6 text-gray-500">
              The hosted dashboard uses fictional data and a read-only
              database account. Daniel Roy&apos;s valid renewal is shown as the
              main compliance-history example.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Project Objectives"
              title="Turning relational data into a useful compliance report"
              description="The project was designed to demonstrate database modelling, SQL joins, date-sensitive business rules, historical record preservation, secure cloud connectivity, and a practical user interface."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {objectives.map(
                (
                  objective,
                ) => (
                  <div
                    key={
                      objective
                    }
                    className="flex gap-3 rounded-2xl border border-white/10 bg-[var(--surface)]/60 p-5"
                  >
                    <CheckCircle2
                      size={
                        20
                      }
                      className="mt-0.5 shrink-0 text-green-400"
                      aria-hidden="true"
                    />

                    <p className="leading-7 text-gray-300">
                      {
                        objective
                      }
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-black/10 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Interactive Dashboard"
              title="A focused interface for exploring qualification status"
              description="The dashboard keeps the reporting logic on the server while providing responsive client-side tools for examining the returned requirements."
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {dashboardFeatures.map(
                (
                  feature,
                ) => {
                  const Icon =
                    feature.icon;

                  return (
                    <article
                      key={
                        feature.title
                      }
                      className="rounded-3xl border border-white/10 bg-[var(--surface)]/65 p-6"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green-400/10 text-green-300">
                        <Icon
                          size={
                            21
                          }
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-white">
                        {
                          feature.title
                        }
                      </h3>

                      <p className="mt-3 leading-7 text-gray-400">
                        {
                          feature.description
                        }
                      </p>
                    </article>
                  );
                },
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Database Design"
              title="Five related tables preserve requirements and award history"
              description="The schema separates roles, employees, qualifications, requirements, and earned credentials so the report can distinguish required training from completed awards without duplicating core data."
            />

            <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white p-4 shadow-2xl shadow-black/20 md:p-8">
              <Image
                src="/projects/cybersecurity-training-tracker/training-tracker-erd.png"
                alt="Entity relationship diagram for the Cybersecurity Training and Certification Tracker"
                width={
                  1800
                }
                height={
                  1100
                }
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="h-auto w-full"
              />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {databaseTables.map(
                (
                  table,
                ) => (
                  <article
                    key={
                      table.name
                    }
                    className="rounded-2xl border border-white/10 bg-[var(--surface)]/60 p-5"
                  >
                    <div className="flex items-center gap-3">
                      <Table2
                        size={
                          19
                        }
                        className="text-cyan-300"
                        aria-hidden="true"
                      />

                      <h3 className="font-mono text-sm font-semibold text-white">
                        {
                          table.name
                        }
                      </h3>
                    </div>

                    <p className="mt-3 leading-7 text-gray-400">
                      {
                        table.purpose
                      }
                    </p>
                  </article>
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-black/10 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Core SQL Logic"
              title="Every requirement remains visible, even without an award"
              description="The report starts with employees and role requirements, then uses a LEFT JOIN to attach matching credentials. This preserves rows for qualifications that have never been earned."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <article className="rounded-3xl border border-green-400/20 bg-green-400/[0.06] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <GitBranch
                    size={
                      22
                    }
                    className="text-green-300"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-semibold text-white">
                    LEFT JOIN requirement preservation
                  </h3>
                </div>

                <p className="mt-4 leading-8 text-gray-300">
                  Role requirements form the authoritative list. Credential
                  records are optional, so a missing award produces null
                  credential values without removing the required
                  qualification from the report.
                </p>

                <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#031410] p-5 text-sm leading-7 text-green-200">
                  <code>{`LEFT JOIN earned_credentials AS ec
  ON ec.staff_id = s.staff_id
 AND ec.qualification_id =
     q.qualification_id
 AND ec.issued_on <= report_date`}</code>
                </pre>
              </article>

              <article className="rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.05] p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <CalendarDays
                    size={
                      22
                    }
                    className="text-cyan-300"
                    aria-hidden="true"
                  />

                  <h3 className="text-xl font-semibold text-white">
                    Date-sensitive classification
                  </h3>
                </div>

                <p className="mt-4 leading-8 text-gray-300">
                  The selected reporting date determines whether the latest
                  applicable award is current, approaching expiry, already
                  expired, or entirely missing.
                </p>

                <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#031410] p-5 text-sm leading-7 text-cyan-100">
                  <code>
                    {
                      classificationSql
                    }
                  </code>
                </pre>
              </article>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Key Reporting Cases"
              title="Renewals and missing qualifications are handled correctly"
              description="Daniel Roy and Maya Ali demonstrate the two most important reporting behaviours in the fictional dataset."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <article className="rounded-3xl border border-green-400/20 bg-green-400/[0.06] p-7 md:p-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green-400/10 text-green-300">
                  <History
                    size={
                      23
                    }
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-green-400">
                  Renewal example
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Daniel Roy
                </h3>

                <p className="mt-4 leading-8 text-gray-300">
                  Daniel has an expired original award and a valid renewal for
                  the same required qualification. The requirement counts once
                  as Current because the latest applicable credential is valid,
                  while both awards remain available in the expandable history.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-gray-400">
                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-green-400"
                      aria-hidden="true"
                    />

                    One role requirement in the compliance total
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-green-400"
                      aria-hidden="true"
                    />

                    Two preserved credential-history records
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-green-400"
                      aria-hidden="true"
                    />

                    Final classification: Current
                  </li>
                </ul>
              </article>

              <article className="rounded-3xl border border-violet-400/20 bg-violet-400/[0.06] p-7 md:p-8">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Users
                    size={
                      23
                    }
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
                  Missing requirement example
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Maya Ali
                </h3>

                <p className="mt-4 leading-8 text-gray-300">
                  Maya&apos;s role requires a qualification she has never
                  earned. Because the report uses the role requirement as its
                  starting point and attaches credentials with a LEFT JOIN, the
                  requirement remains visible and is classified as Missing.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-gray-400">
                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />

                    Required qualification remains in the result
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />

                    Credential count remains zero
                  </li>

                  <li className="flex gap-3">
                    <CheckCircle2
                      size={
                        18
                      }
                      className="mt-0.5 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />

                    Final classification: Missing
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-black/10 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Deployment Architecture"
              title="A separate application with a restricted cloud database connection"
              description="The interactive demonstration is isolated from the main portfolio, deployed as its own Vercel project, and connected to a hosted MySQL-compatible database using server-side credentials."
            />

            <div className="mt-12 grid gap-4">
              {architecture.map(
                (
                  item,
                ) => (
                  <article
                    key={
                      item.step
                    }
                    className="grid gap-4 rounded-2xl border border-white/10 bg-[var(--surface)]/60 p-5 md:grid-cols-[72px_220px_minmax(0,1fr)] md:items-center md:p-6"
                  >
                    <span className="font-mono text-sm font-semibold text-green-400">
                      {
                        item.step
                      }
                    </span>

                    <h3 className="font-semibold text-white">
                      {
                        item.title
                      }
                    </h3>

                    <p className="leading-7 text-gray-400">
                      {
                        item.description
                      }
                    </p>
                  </article>
                ),
              )}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {securityControls.map(
                (
                  control,
                ) => {
                  const Icon =
                    control.icon;

                  return (
                    <article
                      key={
                        control.title
                      }
                      className="rounded-3xl border border-white/10 bg-[var(--surface)]/65 p-6"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                        <Icon
                          size={
                            21
                          }
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-5 text-xl font-semibold text-white">
                        {
                          control.title
                        }
                      </h3>

                      <p className="mt-3 leading-7 text-gray-400">
                        {
                          control.description
                        }
                      </p>
                    </article>
                  );
                },
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Verification"
              title="A repeatable reporting baseline"
              description="The fictional dataset provides a known expected result for validating the SQL report, dashboard cards, filters, and hosted deployment."
            />

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {baselineResults.map(
                (
                  result,
                ) => (
                  <article
                    key={
                      result.status
                    }
                    className={`rounded-2xl border p-5 ${result.colour}`}
                  >
                    <p className="text-sm font-medium">
                      {
                        result.status
                      }
                    </p>

                    <p className="mt-3 text-3xl font-bold text-white">
                      {
                        result.count
                      }
                    </p>
                  </article>
                ),
              )}
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-[var(--surface)]/60 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white">
                Baseline acceptance checks
              </h3>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  "The report returns exactly 10 role requirements",
                  "The status totals equal 3 Current, 2 Expiring soon, 2 Expired, and 3 Missing",
                  "Daniel Roy appears once as Current with two history records",
                  "Maya Ali remains visible as Missing with no credential record",
                  "Changing the report date updates the URL and reruns the server query",
                  "Search, qualification filtering, and status filtering work together",
                ].map(
                  (
                    check,
                  ) => (
                    <div
                      key={
                        check
                      }
                      className="flex gap-3"
                    >
                      <CheckCircle2
                        size={
                          19
                        }
                        className="mt-0.5 shrink-0 text-green-400"
                        aria-hidden="true"
                      />

                      <p className="leading-7 text-gray-300">
                        {
                          check
                        }
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/5 bg-black/10 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Future Development"
              title="From read-only preview to an isolated visitor sandbox"
              description="The current deployment intentionally protects a canonical demonstration dataset. A later phase can add controlled editing without allowing visitors to affect one another or the baseline records."
            />

            <div className="mt-10 rounded-3xl border border-amber-400/20 bg-amber-400/[0.06] p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-300">
                  <RotateCcw
                    size={
                      21
                    }
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Planned authenticated sandbox
                  </h3>

                  <p className="mt-3 max-w-3xl leading-7 text-gray-400">
                    Editable functionality will be added only after visitor
                    identity and dataset isolation are implemented. The public
                    read-only report remains the safe first release.
                  </p>
                </div>
              </div>

              <ul className="mt-7 grid gap-4 md:grid-cols-2">
                {futureDevelopment.map(
                  (
                    item,
                  ) => (
                    <li
                      key={
                        item
                      }
                      className="flex gap-3 rounded-2xl border border-white/10 bg-black/10 p-4"
                    >
                      <CheckCircle2
                        size={
                          18
                        }
                        className="mt-0.5 shrink-0 text-amber-300"
                        aria-hidden="true"
                      />

                      <span className="leading-7 text-gray-300">
                        {
                          item
                        }
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="px-6 py-20 md:py-24">
        <Container>
          <div className="mx-auto max-w-5xl rounded-3xl border border-green-400/20 bg-gradient-to-br from-green-400/[0.09] to-cyan-400/[0.04] p-8 text-center shadow-2xl shadow-black/20 md:p-12">
            <Database
              size={
                38
              }
              className="mx-auto text-green-300"
              aria-hidden="true"
            />

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-green-400">
              Explore the implementation
            </p>

            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Run the live qualification report
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              Explore the fictional dataset, change the reporting date, filter
              qualification states, and inspect the renewal history behind the
              final compliance classification.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="https://tracker.meetshawon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
              >
                Launch Demo

                <ExternalLink
                  size={
                    17
                  }
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="https://github.com/Shawon1024/cyber-training-tracker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/10 px-6 py-3 font-semibold text-white transition hover:border-green-400/30 hover:text-green-300"
              >
                <GitHubIcon />

                View Repository
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}