import { contact } from "@/data/resume";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="contact-heading"
          title="Contact"
          subtitle="Get in touch for collaborations or opportunities"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <a
            href={`mailto:${contact.email}`}
            className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-500/30 hover:bg-white/10"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Email
            </p>
            <p className="mt-2 text-sm font-medium text-cyan-400">
              {contact.email}
            </p>
          </a>
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-500/30 hover:bg-white/10"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Phone
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              {contact.phone}
            </p>
          </a>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Location
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              {contact.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
