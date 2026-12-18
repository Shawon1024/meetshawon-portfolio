import type {
  Metadata,
} from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Clapperboard,
  Construction,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title:
    "Private Media Platform — Under Development",

  description:
    "A private, invite-only media streaming platform currently under development.",

  alternates: {
    canonical:
      "https://media.meetshawon.com",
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
      "https://media.meetshawon.com",

    title:
      "Private Media Platform — Under Development",

    description:
      "A private, invite-only media experience currently under development.",
  },
};

const platformDetails = [
  {
    title:
      "Private access",

    description:
      "The completed platform will be available exclusively to invited and authorised users.",

    icon:
      LockKeyhole,
  },

  {
    title:
      "Secure by design",

    description:
      "Authentication, permissions and protected media access are being designed with security in mind.",

    icon:
      ShieldCheck,
  },

  {
    title:
      "Self-hosted media",

    description:
      "Media will remain privately managed rather than being published as a public catalogue.",

    icon:
      Clapperboard,
  },
];

export default function MediaDevelopmentPage() {
  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden px-6 py-20">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-green-500/10 blur-3xl" />

        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-3xl" />

        <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-emerald-500/[0.06] blur-3xl" />
      </div>

      <section className="relative mx-auto w-full max-w-5xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--surface)]/75 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="border-b border-white/10 bg-gradient-to-r from-green-400/[0.08] via-transparent to-cyan-400/[0.06] px-6 py-10 text-center md:px-12 md:py-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-green-400/20 bg-green-400/10 text-green-300">
              <Construction
                size={30}
                aria-hidden="true"
              />
            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
              Platform under development
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
              Private Media
            </p>

            <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              Your private cinema is being prepared.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
              A secure, invite-only media streaming experience is currently
              being designed and developed. Public registration and media
              access are not available.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <div className="grid gap-5 md:grid-cols-3">
              {platformDetails.map(
                (
                  item,
                ) => {
                  const Icon =
                    item.icon;

                  return (
                    <article
                      key={
                        item.title
                      }
                      className="rounded-2xl border border-white/10 bg-black/10 p-6"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-400/10 text-green-300">
                        <Icon
                          size={21}
                          aria-hidden="true"
                        />
                      </div>

                      <h2 className="mt-5 text-lg font-semibold text-white">
                        {
                          item.title
                        }
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-gray-400">
                        {
                          item.description
                        }
                      </p>
                    </article>
                  );
                },
              )}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-center md:p-8">
              <h2 className="text-xl font-semibold text-white">
                Access is not available yet
              </h2>

              <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-400">
                Accounts will eventually be issued directly by the
                administrator. There is no public registration, waiting list
                or account application process.
              </p>

              <Link
                href="https://meetshawon.com"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-medium text-white transition hover:border-green-400/40 hover:bg-green-400/10 hover:text-green-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300"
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
          Private platform · Invite-only access · No public media catalogue
        </p>
      </section>
    </main>
  );
}