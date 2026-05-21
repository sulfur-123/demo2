type SectionHeadingProps = {
  id: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({
  id,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
      <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 to-teal-500" />
    </div>
  );
}
