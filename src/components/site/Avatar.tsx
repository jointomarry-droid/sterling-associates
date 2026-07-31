import { initials } from "@/lib/format";

const PALETTES = [
  "from-navy-700 to-navy-900",
  "from-gold-500 to-gold-700",
  "from-navy-500 to-navy-800",
  "from-gold-600 to-navy-800",
  "from-navy-600 to-navy-950",
];

export function Avatar({
  name,
  className = "h-16 w-16 text-xl",
}: {
  name: string;
  className?: string;
}) {
  const palette = PALETTES[(name.charCodeAt(0) + name.length) % PALETTES.length];
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-serif font-semibold text-white ${palette} ${className}`}
    >
      {initials(name)}
    </div>
  );
}
