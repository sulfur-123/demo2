import { education } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="education-heading"
          title="Education"
          subtitle="Academic background"
        />
        <article className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold text-white">
            {education.degree}
          </h3>
          <p className="mt-2 text-base text-slate-400">{education.university}</p>
          <time className="mt-2 block text-sm text-cyan-400">
            {education.period}
          </time>
        </article>
      </div>
    </section>
  );
}
