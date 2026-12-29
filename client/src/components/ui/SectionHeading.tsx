export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
  titleClassName = "",
}: SectionHeadingProps) {
  const alignClasses = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 md:gap-[15px] ${alignClasses} ${className}`.trim()}>
      {eyebrow ? (
        <p className="text-[18px] sm:text-[22px] lg:text-[30px] font-semibold uppercase tracking-[1.56px] text-primary leading-[1.21]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className={["text-[28px] sm:text-[36px] lg:text-[48px] font-semibold text-black leading-[1.21]", titleClassName].filter(Boolean).join(" ")}>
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
