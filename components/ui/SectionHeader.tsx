interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className = "",
  titleClassName = "",
  subtitleClassName,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div className={`mb-12 ${isCenter ? "text-center" : "text-left"} ${className}`}>
      <h2
        className={`font-cormorant text-4xl md:text-5xl font-bold text-navy leading-tight ${titleClassName}`}
      >
        {title}
      </h2>
      <div className={`mt-4 h-px w-16 bg-gold ${isCenter ? "mx-auto" : ""}`} />
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed max-w-2xl ${
            subtitleClassName ?? "text-gray-600"
          } ${isCenter ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
