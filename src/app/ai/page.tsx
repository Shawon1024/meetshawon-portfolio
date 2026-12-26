import type {
  Metadata,
} from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Blocks,
  Construction,
  FileText,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Duha — Coming Soon",

  description:
    "Duha is a security and infrastructure intelligence workspace currently being developed by Meet Shawon.",

  alternates: {
    canonical:
      "https://ai.meetshawon.com",
  },

  robots: {
    index:
      false,

    follow:
      false,

    noarchive:
      true,

    nosnippet:
      true,

    noimageindex:
      true,
  },

  openGraph: {
    type:
      "website",

    url:
      "https://ai.meetshawon.com",

    siteName:
      "Duha by Meet Shawon",

    title:
      "Duha — Security and Infrastructure Intelligence",

    description:
      "A focused AI workspace for defensive security, infrastructure, technical analysis and documentation. Coming soon.",
  },

  twitter: {
    card:
      "summary_large_image",

    title:
      "Duha — Coming Soon",

    description:
      "A security and infrastructure intelligence workspace by Meet Shawon.",
  },
};

const capabilities = [
  {
    title:
      "Security-aware guidance",

    description:
      "Clear, responsible assistance for defensive cybersecurity concepts, authorised analysis and safer technical decision-making.",

    icon:
      ShieldCheck,
  },

  {
    title:
      "Infrastructure support",

    description:
      "Focused help with networking, Linux, self-hosting, virtualisation, secure systems and operational troubleshooting.",

    icon:
      Blocks,
  },

  {
    title:
      "Technical documentation",

    description:
      "Transform notes, findings and technical work into structured documentation, reports and reusable project evidence.",

    icon:
      FileText,
  },
];

const developmentStages = [
  {
    label:
      "Product identity",

    status:
      "Designed",

    active:
      true,
  },

  {
    label:
      "Interface and experience",

    status:
      "In development",

    active:
      true,
  },

  {
    label:
      "Core intelligence platform",

    status:
      "Planned",

    active:
      false,
  },

  {
    label:
      "Private preview",

    status:
      "Planned",

    active:
      false,
  },
];

export default function DuhaComingSoonPage() {
  return (
    <main className="relative isolate overflow-hidden px-6 py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/[0.08] blur-3xl" />

        <div className="absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-emerald-400/[0.06] blur-3xl" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.07] blur-3xl" />
      </div>

      <section className="mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--surface)]/70 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="border-b border-white/10 px-6 py-10 md:px-12 md:py-14">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#061a18] shadow-xl shadow-black/15">
                <Image
                  src="/duha-logo.png"
                  alt="Duha by Meet Shawon"
                  width={960}
                  height={344}
                  priority
                  sizes="(max-width: 768px) 90vw, 768px"
                  className="h-auto w-full rounded-3xl"
                />
              </div>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
                <Construction
                  size={15}
                  aria-hidden="true"
                />

                Currently in development
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
                Security and infrastructure intelligence
              </p>

              <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
                A focused technical workspace is taking shape.
              </h1>

              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-300 md:text-lg">
                Duha is being developed as a specialised AI workspace for
                defensive cybersecurity, infrastructure, technical analysis
                and professional documentation.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-4 py-2 text-emerald-200">
                  <LockKeyhole
                    size={15}
                    aria-hidden="true"
                  />

                  Private development
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-4 py-2 text-cyan-200">
                  <Sparkles
                    size={15}
                    aria-hidden="true"
                  />

                  Purpose-built workflows
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-10 lg:p-12">
            <div className="grid gap-5 md:grid-cols-3">
              {capabilities.map(
                (
                  capability,
                ) => {
                  const Icon =
                    capability.icon;

                  return (
                    <article
                      key={
                        capability.title
                      }
                      className="rounded-2xl border border-white/10 bg-black/10 p-6"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-300">
                        <Icon
                          size={21}
                          aria-hidden="true"
                        />
                      </div>

                      <h2 className="mt-5 text-lg font-semibold text-white">
                        {
                          capability.title
                        }
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-gray-400">
                        {
                          capability.description
                        }
                      </p>
                    </article>
                  );
                },
              )}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <section className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  What is happening now
                </p>

                <h2 className="mt-3 text-2xl font-semibold text-white">
                  Building the foundation carefully
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  The current work is focused on product design, secure
                  architecture, responsible-use boundaries, account access,
                  conversation privacy and the first specialised technical
                  workflows.
                </p>

                <p className="mt-4 leading-7 text-gray-400">
                  Duha is not publicly available yet. A private preview will
                  be considered after the platform has been tested for
                  reliability, safety and appropriate access control.
                </p>
              </section>

              <section className="rounded-2xl border border-white/10 bg-black/10 p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
                  Development status
                </p>

                <div className="mt-5 space-y-3">
                  {developmentStages.map(
                    (
                      stage,
                    ) => (
                      <div
                        key={
                          stage.label
                        }
                        className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3"
                      >
                        <span className="text-sm text-gray-300">
                          {
                            stage.label
                          }
                        </span>

                        <span
                          className={`text-xs font-semibold ${
                            stage.active
                              ? "text-emerald-300"
                              : "text-gray-500"
                          }`}
                        >
                          {
                            stage.status
                          }
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </section>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-r from-emerald-400/[0.06] via-transparent to-cyan-400/[0.06] p-6 text-center md:p-8">
              <h2 className="text-xl font-semibold text-white">
                Access is not available yet
              </h2>

              <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-400">
                There is currently no public registration, waiting list or
                production AI service. Updates will be shared through the Meet
                Shawon portfolio as development progresses.
              </p>

              <Link
                href="https://meetshawon.com"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-medium text-white transition hover:border-emerald-300/40 hover:bg-emerald-300/[0.08] hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <ArrowLeft
                  size={18}
                  aria-hidden="true"
                />

                Return to Meet Shawon
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-gray-500">
          Duha by Meet Shawon · Private development · No public access
        </p>
      </section>
    </main>
  );
}
