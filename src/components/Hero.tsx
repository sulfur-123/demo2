import { contact, profile } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/30 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-cyan-400">
          Portfolio
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-slate-300 sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-3 text-base text-slate-400">
          {profile.yearsOfExperience} years of experience · {profile.location}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#technologies"
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 px-6 py-3 text-sm font-semibold text-[#0a0f1a] transition-opacity hover:opacity-90"
          >
            View Technologies
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/50 hover:bg-white/5"
          >
            Contact Me
          </a>
          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
