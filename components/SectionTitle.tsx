interface SectionTitleProps {
  en: string;
  ja: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionTitle({ en, ja, center = false, light = false }: SectionTitleProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <p
        className={`text-xs tracking-[0.4em] uppercase mb-3 ${
          light ? "text-stone-400" : "text-stone-400"
        }`}
        style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.4em" }}
      >
        {en}
      </p>
      <h2
        className={`text-2xl md:text-4xl tracking-wider leading-relaxed ${
          light ? "text-stone-100" : "text-stone-800"
        }`}
        style={{ fontFamily: "'Noto Serif JP', serif" }}
      >
        {ja}
      </h2>
    </div>
  );
}
