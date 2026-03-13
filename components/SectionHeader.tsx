type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignClass}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-copper">
        {eyebrow}
      </span>
      <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">{title}</h2>
      <p className="text-base leading-8 text-ink/70 md:text-lg">{description}</p>
    </div>
  );
}
