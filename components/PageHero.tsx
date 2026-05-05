interface PageHeroProps {
  en: string;
  ja: string;
  bg?: string;
}

export default function PageHero({ en, ja, bg = "bg-stone-800" }: PageHeroProps) {
  return (
    <div className={`${bg} pt-32 pb-16 px-6`}>
      <div className="max-w-5xl mx-auto">
        <p
          className="text-xs tracking-[0.5em] uppercase text-stone-400 mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {en}
        </p>
        <h1
          className="text-3xl md:text-5xl font-light text-stone-100 tracking-wider"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          {ja}
        </h1>
      </div>
    </div>
  );
}
