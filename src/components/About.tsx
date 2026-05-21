import { summary } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="about-heading"
          title="About"
          subtitle="Background and professional focus"
        />
        <p className="max-w-3xl text-lg leading-relaxed text-slate-300">
          {summary}
        </p>
      </div>
    </section>
  );
}
