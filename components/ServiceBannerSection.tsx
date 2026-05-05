import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ServiceBannerSection() {
  return (
    <section className="relative h-[460px] overflow-hidden">
      <Image
        src="/24462706_s.jpg"
        alt="リフォーム相談"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p
          className="text-xs tracking-[0.5em] uppercase text-white/50 mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Free Consultation
        </p>
        <h2
          className="text-3xl md:text-5xl font-light text-white tracking-wider mb-6 leading-tight"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          まずは、<br className="md:hidden" />お気軽にご相談を。
        </h2>
        <p className="text-sm text-white/65 leading-loose mb-10 max-w-sm font-light">
          東大阪を中心に関西一円でお伺いします。
        </p>
        <a
          href="/#contact"
          className="flex items-center gap-3 border border-white/60 text-white text-xs tracking-widest uppercase px-8 py-4 hover:bg-white hover:text-stone-800 transition-all duration-300"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          お問い合わせはこちら <ArrowRight size={13} />
        </a>
      </div>
    </section>
  );
}
