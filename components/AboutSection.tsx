import Image from "next/image";
import SectionTitle from "./SectionTitle";
import { FadeUp, SlideRight } from "./MotionWrapper";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-36 bg-[#FAF8F3]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <SectionTitle en="Our Philosophy" ja={"掃除に始まり、\n掃除に終わる。"} />
            <p className="mt-8 text-sm text-stone-500 leading-[2.2] max-w-md" style={{ fontWeight: 300 }}>
              技術と経験は大切なことです。しかし、技術だけを磨いた結果、基本を疎かにしてしまう業者がいるのも事実。
              当社は、初心を忘れることなく基本を徹底しています。
            </p>
            <p className="mt-4 text-sm text-stone-500 leading-[2.2] max-w-md" style={{ fontWeight: 300 }}>
              お客様のお住まいの悩みや疑問を一緒になって考え解決してまいります。
              代表の阿佐が独立して20年以上。息子も同じ業界に入り、親子二人三脚で業務に取り組んでいます。
            </p>
            <div className="mt-10 flex items-center gap-4">
              <div className="h-px w-10 bg-[#8A6A43]" />
              <p className="text-xs tracking-[0.3em] text-[#8A6A43] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Asa Katsuhiro — Representative
              </p>
            </div>
          </FadeUp>

          <SlideRight className="relative">
            <div className="relative h-[480px] md:h-[560px]">
              <Image
                src="/23558644_s.jpg"
                alt="阿佐工務店の施工風景"
                fill
                className="object-cover"
              />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 hidden md:block">
                <Image
                  src="/22875445_s.jpg"
                  alt="内装施工例"
                  fill
                  className="object-cover border-4 border-white"
                />
              </div>
            </div>
          </SlideRight>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-[#E5DED2] pt-16">
          {[
            { num: "20+", label: "年の実績" },
            { num: "500+", label: "施工件数" },
            { num: "関西", label: "一円対応" },
            { num: "2社", label: "LIXIL / Panasonic" },
          ].map((item, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="text-center">
                <p
                  className="text-4xl md:text-5xl text-stone-700"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.num}
                </p>
                <p className="mt-2 text-xs text-stone-400 tracking-widest">{item.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
