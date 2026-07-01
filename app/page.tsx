"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Tab = "overview" | "projects" | "learnings";
type Theme = "light" | "dark";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "learnings", label: "Learnings" },
];

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const theme = useTheme();

  return (
    <div className="flex min-h-screen flex-col">
      <Nav tab={tab} setTab={setTab} theme={theme} />
      <main className="flex-1">
        {tab === "overview" && <Overview />}
        {tab === "projects" && <Projects />}
        {tab === "learnings" && <Learnings />}
      </main>
      <Footer />
    </div>
  );
}

/* -------------------------------------------------------------- Theme --- */

function useTheme() {
  // The inline script in layout.tsx sets data-theme before paint; mirror it
  // here so React state matches, then persist the user's choice.
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const current =
      (document.documentElement.getAttribute("data-theme") as Theme) ||
      "light";
    setThemeState(current);
  }, []);

  const setTheme = (next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setThemeState(next);
  };

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  return { theme, toggle };
}

/* ---------------------------------------------------------------- Nav --- */

function Nav({
  tab,
  setTab,
  theme,
}: {
  tab: Tab;
  setTab: (t: Tab) => void;
  theme: { theme: Theme; toggle: () => void };
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hairline)] backdrop-blur-xl backdrop-saturate-150 [background:var(--nav-bg)]">
      <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-5">
        <button
          onClick={() => setTab("overview")}
          className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[var(--foreground)] transition-opacity hover:opacity-70"
        >
          <AppleLogo />
          <span>Anthony Kobzar</span>
        </button>
        <div className="flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {TABS.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => setTab(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                    tab === t.id
                      ? "bg-[var(--foreground)] text-[var(--background)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
          <ThemeToggle theme={theme.theme} toggle={theme.toggle} />
        </div>
      </nav>
    </header>
  );
}

function ThemeToggle({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--foreground)]/10 hover:text-[var(--foreground)]"
    >
      {isDark ? (
        // Sun
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // Moon
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
        </svg>
      )}
    </button>
  );
}

function AppleLogo() {
  return (
    <svg
      viewBox="0 0 14 17"
      aria-hidden
      className="h-4 w-4 fill-[var(--foreground)]"
    >
      <path d="M11.6 9c0-1.8 1.5-2.7 1.6-2.7-.9-1.3-2.2-1.5-2.7-1.5-1.1-.1-2.2.7-2.8.7-.6 0-1.5-.6-2.4-.6-1.2 0-2.4.7-3 1.8-1.3 2.2-.3 5.5.9 7.3.6.9 1.3 1.9 2.2 1.8.9 0 1.2-.6 2.3-.6s1.4.6 2.4.5c1-.02 1.6-.9 2.2-1.8.7-1 1-2 1-2.05-.02-.01-1.9-.74-1.9-2.9zM9.9 3.5c.5-.6.8-1.4.7-2.3-.7.03-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.2.8.06 1.6-.4 2.2-1z" />
    </svg>
  );
}

/* ----------------------------------------------------------- Overview --- */

function Overview() {
  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
        <div className="mx-auto mb-8 h-36 w-36 overflow-hidden rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.18)] ring-1 ring-[var(--hairline)] sm:h-44 sm:w-44">
          <Image
            src="/me.jpeg"
            alt="Anthony Kobzar"
            width={352}
            height={352}
            priority
            className="h-full w-full object-cover"
          />
        </div>
        <p className="mb-3 text-[15px] font-medium text-[var(--accent)]">
          Summer 2026 · Software Engineering Intern
        </p>
        <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tightest text-[var(--foreground)] sm:text-7xl">
          My time at Apple.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          A short record of the work I shipped, the people I learned from, and
          the ideas I carried with me — designed the way Apple builds things:
          simply, and with care.
        </p>
      </section>

      {/* At a glance cards */}
      <section className="mx-auto grid max-w-5xl gap-5 px-5 pb-20 sm:grid-cols-3">
        <Card
          eyebrow="Role"
          title="SWE Intern"
          body="Building internal tooling and prototypes, from first sketch to shipped feature."
        />
        <Card
          eyebrow="Focus"
          title="Design & Craft"
          body="Obsessing over the details that make software feel effortless to use."
        />
        <Card
          eyebrow="Team"
          title="Collaboration"
          body="Learning how great products come from many hands moving in one direction."
        />
      </section>

      {/* Intro band */}
      <section className="border-t border-[var(--hairline)] bg-[var(--surface)]">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Hello, I&apos;m Anthony.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">
            I joined Apple to learn what it takes to build products used by
            people all over the world. This site is my way of reflecting on that
            experience — a place to point to the projects I worked on and the
            lessons that stuck. Use the tabs above to explore.
          </p>
        </div>
      </section>
    </div>
  );
}

function Card({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-7 text-left transition-transform duration-300 hover:-translate-y-1">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
        {body}
      </p>
    </div>
  );
}

/* ----------------------------------------------------------- Projects --- */
/* Intentionally left blank per project brief — to be populated from the
   demoproject work later. */

function Projects() {
  return (
    <div className="animate-fade-up mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center px-5 py-24 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--hairline)]">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 stroke-[var(--muted)]"
          fill="none"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
        </svg>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
        Projects
      </h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-[var(--muted)]">
        Coming soon. This space is reserved for the work from my internship.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------- Learnings --- */

const LEARNINGS = [
  {
    title: "Simplicity is the hard part",
    body: "The features that feel obvious took the most iteration. Removing was harder — and more valuable — than adding.",
  },
  {
    title: "Ship, then refine",
    body: "Getting something real in front of people beat polishing in isolation. Feedback loops shape the product.",
  },
  {
    title: "Details compound",
    body: "A little easing here, a clearer label there. Small acts of care add up to software that feels trustworthy.",
  },
  {
    title: "Ask the naive question",
    body: "The best conversations started with 'why do we do it this way?' Curiosity travels further than certainty.",
  },
  {
    title: "Own the outcome",
    body: "Being an intern was never a reason to think small. I learned to take responsibility end to end.",
  },
  {
    title: "Great teams over-communicate",
    body: "Clarity in a doc or a quick sync saved days. Writing things down was a feature, not overhead.",
  },
];

function Learnings() {
  return (
    <div className="animate-fade-up">
      <section className="mx-auto max-w-5xl px-5 pt-20 pb-10 text-center sm:pt-28">
        <h1 className="text-4xl font-semibold tracking-tightest text-[var(--foreground)] sm:text-6xl">
          What I learned.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          A few ideas that changed how I think about building software.
        </p>
      </section>
      <section className="mx-auto grid max-w-5xl gap-5 px-5 pb-24 sm:grid-cols-2">
        {LEARNINGS.map((l, i) => (
          <div
            key={l.title}
            className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-7 text-left"
          >
            <span className="text-sm font-semibold text-[var(--accent)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--foreground)]">
              {l.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
              {l.body}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------- Footer --- */

function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)]">
      <div className="mx-auto max-w-5xl px-5 py-8 text-center text-[13px] text-[var(--muted)]">
        Made by Anthony Kobzar · Apple Internship
      </div>
    </footer>
  );
}
