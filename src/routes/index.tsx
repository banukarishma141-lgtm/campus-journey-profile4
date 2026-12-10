import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  Phone,
} from "lucide-react";

import { siteName } from "@/content/site";
import { getPortfolio, lockSite } from "@/lib/gate.functions";

const title = `${siteName} — Portfolio`;
const description = `The personal portfolio of ${siteName}.`;

// Everything on this page comes from the password-gated server function; a locked visitor is
// redirected to /unlock and receives none of it.
export const Route = createFileRoute("/")({
  loader: () => getPortfolio(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Index,
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
      <p>
        This page didn't load.{" "}
        <a href="/" className="text-brand underline">
          Try again
        </a>
      </p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <p>Page not found.</p>
    </div>
  ),
});

const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span className="text-brand">{index}</span> / {children}
    </p>
  );
}

function Index() {
  const { profile, facts, education, skills, goals, portraitUrl, resume } = Route.useLoaderData();
  const router = useRouter();
  const lock = useServerFn(lockSite);

  async function onLock() {
    await lock();
    await router.navigate({ to: "/unlock" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4 sm:gap-6">
          <a
            href="#top"
            className="min-w-0 truncate font-display text-lg tracking-tight sm:text-xl"
          >
            {profile.name}
            <span className="text-brand">.</span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand"
          >
            <Mail className="size-4" aria-hidden />
            Say hello
          </a>
        </div>
      </header>

      <main id="top">
        {/* Intro */}
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 md:pb-28 md:pt-20">
          <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_20rem] md:items-center lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {profile.year} {profile.role} · {profile.university}
              </p>
              <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
                Finding the story hidden <em className="text-brand">in the data.</em>
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {profile.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-brand-foreground transition-transform hover:-translate-y-0.5"
                >
                  More about me
                  <ArrowDown className="size-4" aria-hidden />
                </a>
                <a
                  href={resume.url}
                  download={resume.filename}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
                >
                  <Download className="size-4" aria-hidden />
                  Download resume
                </a>
                <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="size-4" aria-hidden />
                  {profile.university}
                </span>
              </div>
            </div>
            <figure className="relative mx-auto w-full max-w-xs md:max-w-none">
              <div
                aria-hidden
                className="absolute -bottom-3 -right-3 size-full rounded-2xl border border-brand"
              />
              <img
                src={portraitUrl}
                alt={`Portrait of ${profile.name}`}
                width={1024}
                height={1280}
                fetchPriority="high"
                className="relative aspect-4/5 w-full rounded-2xl border border-border object-cover object-top"
              />
            </figure>
          </div>
          <dl className="mt-16 grid grid-cols-3 gap-4 border-t border-border pt-6 md:max-w-xl md:gap-12">
            {facts.map((f) => (
              <div key={f.label}>
                <dd className="font-display text-3xl sm:text-4xl">{f.value}</dd>
                <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  {f.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>

        {/* About and education */}
        <section id="about" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
            <div>
              <SectionLabel index="01">About</SectionLabel>
              <h2 className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">
                A beginner with big plans.
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                {profile.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div>
              <SectionLabel index="02">Education</SectionLabel>
              <ol className="mt-5 divide-y divide-border border-y border-border">
                {education.map((e) => (
                  <li key={e.title} className="py-7">
                    <p className="font-mono text-xs tracking-[0.15em] text-brand">{e.period}</p>
                    <h3 className="mt-2 font-display text-2xl">{e.title}</h3>
                    <p className="mt-1 text-sm font-medium">{e.place}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Skills and achievements */}
        <section id="skills" className="scroll-mt-20 border-t border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28">
            <div>
              <SectionLabel index="03">Skills</SectionLabel>
              <dl className="mt-5 divide-y divide-border border-y border-border">
                {skills.map((s) => (
                  <div key={s.group} className="grid gap-3 py-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
                    <dt className="font-display text-xl">{s.group}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span key={item} className="rounded-md bg-secondary px-3 py-1.5 text-sm">
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <SectionLabel index="04">Goals</SectionLabel>
              <ul className="mt-5 divide-y divide-border border-y border-border">
                {goals.map((g, i) => (
                  <li key={g} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
                    <span className="font-mono text-xs tracking-[0.15em] text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="text-brand">05</span> / Contact
            </p>
            <h2 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
              Want to learn or build together? <em className="text-brand">Let's talk.</em>
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-12 inline-flex max-w-full items-center gap-3 border-b border-border pb-2 font-display text-xl transition-colors hover:border-brand hover:text-brand sm:text-4xl"
            >
              <span className="min-w-0 break-all">{profile.email}</span>
              <ArrowUpRight className="size-6 shrink-0" aria-hidden />
            </a>
            <p className="mt-8">
              <a
                href={`tel:${profile.phone.dial}`}
                className="inline-flex items-center gap-3 font-mono text-base text-muted-foreground transition-colors hover:text-brand sm:text-lg"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {profile.phone.display}
              </a>
            </p>
            <ul className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-10">
              {profile.links.map((link) => {
                const Icon = link.kind === "github" ? Github : Linkedin;
                const content = (
                  <>
                    <Icon className="size-4 shrink-0" aria-hidden />
                    <span className="text-foreground">{link.label}</span>
                    <span className="min-w-0 break-all">{link.value}</span>
                  </>
                );
                const base =
                  "inline-flex max-w-full items-center gap-3 font-mono text-base text-muted-foreground sm:text-lg";
                return (
                  <li key={link.kind} className="min-w-0">
                    {link.url ? (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`${base} transition-colors hover:text-brand`}
                      >
                        {content}
                      </a>
                    ) : (
                      <span className={base}>{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <footer className="text-muted-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t border-border px-6 py-6 font-mono text-xs">
          <span>© 2026 {profile.name}</span>
          <button
            type="button"
            onClick={onLock}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand"
          >
            <Lock className="size-3.5" aria-hidden />
            Lock portfolio
          </button>
        </div>
      </footer>
    </div>
  );
}
