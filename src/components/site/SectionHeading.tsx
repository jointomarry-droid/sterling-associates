export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";
  const eyebrowClass = align === "center" ? "eyebrow-center" : "eyebrow";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className={`${eyebrowClass} mb-3 inline-flex items-center gap-2 text-gold-600`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-semibold leading-tight md:text-4xl ${
          light ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-navy-200" : "text-navy-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
