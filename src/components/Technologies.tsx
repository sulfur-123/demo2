import { skillCategories } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function Technologies() {
  return (
    <section
      id="technologies"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="technologies-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="technologies-heading"
          title="Technologies"
          subtitle="Key tools and platforms I am proficient in, organized by domain"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <article
              key={category.name}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-cyan-500/30"
            >
              <h3 className="text-lg font-semibold text-white">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {category.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <span
                      className="inline-block cursor-help rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/20"
                      title={skill.proficiencyNote}
                      tabIndex={0}
                    >
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
              <details className="mt-4 group">
                <summary className="cursor-pointer text-xs font-medium text-cyan-400 hover:text-cyan-300">
                  View proficiency details
                </summary>
                <ul className="mt-3 space-y-2 border-t border-white/10 pt-3" role="list">
                  {category.skills.map((skill) => (
                    <li key={`detail-${skill.name}`} className="text-xs">
                      <span className="font-medium text-slate-300">
                        {skill.name}:
                      </span>{" "}
                      <span className="text-slate-500">
                        {skill.proficiencyNote}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
