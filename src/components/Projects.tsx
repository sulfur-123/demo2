import { projects } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-heading"
          title="Key Projects"
          subtitle="Selected work spanning GenAI, NLP, computer vision, and ML analytics"
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-teal-500/30"
            >
              <h3 className="text-lg font-semibold text-white">
                {project.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {project.technologies.map((tech) => (
                  <li key={tech}>
                    <span className="rounded-md bg-teal-500/10 px-2 py-1 text-xs font-medium text-teal-300">
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
