import { experience } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="experience-heading"
          title="Work Experience"
          subtitle="Professional roles and key contributions"
        />
        <ol className="relative space-y-0 border-l border-white/10 pl-8">
          {experience.map((job, index) => (
            <li
              key={`${job.company}-${job.period}`}
              className="relative mb-10 last:mb-0"
            >
              <span
                className="absolute -left-[2.125rem] top-1 flex h-4 w-4 rounded-full border-2 border-cyan-400 bg-[#0a0f1a]"
                aria-hidden="true"
              />
              <div className="ml-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                  <time className="text-sm text-cyan-400">{job.period}</time>
                </div>
                <p className="text-base font-medium text-slate-400">
                  {job.company}
                </p>
                <ul className="mt-4 space-y-2" role="list">
                  {job.highlights.map((highlight) => (
                    <li
                      key={highlight.slice(0, 48)}
                      className="flex gap-2 text-sm leading-relaxed text-slate-400"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              {index < experience.length - 1 && (
                <span className="sr-only">Next position</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
