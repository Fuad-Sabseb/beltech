export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
  eyebrowClassName = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 md:gap-[15px] ${alignClasses} ${className}`.trim()}>
      {eyebrow ? (
        <p
          className={[
            "text-[14px] font-semibold uppercase tracking-[0.1em] text-primary leading-[1.4]",
            eyebrowClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className={["text-[26px] sm:text-[32px] lg:text-[42px] font-semibold text-black leading-[1.2]", titleClassName].filter(Boolean).join(" ")}>
        {title}
      </h2>
      {subtitle ? (
        <p className="text-[14px] sm:text-[16px] text-muted max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
