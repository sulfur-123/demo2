import { contact, profile } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#060a12] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-sm text-slate-500">
          © {year} {profile.name}. All rights reserved.
        </p>
        <a
          href={`mailto:${contact.email}`}
          className="text-sm text-cyan-400 transition-colors hover:text-cyan-300"
        >
          {contact.email}
        </a>
      </div>
    </footer>
  );
}
