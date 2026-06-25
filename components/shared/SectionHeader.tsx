interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const textAlign = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${textAlign} mb-14`}>
      {eyebrow && (
        <p className={`text-xs tracking-widest uppercase mb-4 font-medium ${light ? "text-[#b8902f]" : "text-[#b8902f]"}`}>
          {eyebrow}
        </p>
      )}
      <div className={`w-10 h-0.5 bg-[#b8902f] mb-5 ${align === "center" ? "self-center" : ""}`} />
      <h2
        className={`font-display text-3xl lg:text-4xl xl:text-5xl font-medium leading-tight max-w-3xl ${
          light ? "text-white" : "text-[#0d1830]"
        } ${align === "center" ? "mx-auto" : ""}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base lg:text-lg leading-relaxed max-w-2xl ${
            light ? "text-slate-300" : "text-slate-600"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
