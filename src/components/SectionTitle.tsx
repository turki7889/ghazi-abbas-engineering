export default function SectionTitle({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-14">
      <span
        className={`inline-block rounded-full px-4 py-1.5 text-sm font-bold mb-4 ${
          light
            ? "bg-brass/15 text-brass border border-brass/30"
            : "bg-navy/5 text-navy border border-navy/10"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`text-3xl sm:text-4xl font-black mb-4 ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      <div className="arch-divider mx-auto mb-5" />
      {description && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-steel-light" : "text-steel"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
