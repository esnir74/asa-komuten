import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { services } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "業務内容 | 阿佐工務店",
  description: "阿佐工務店の業務内容一覧。水回りリフォーム・内装・外壁・屋根・雨漏り・外構・店舗リフォームまで東大阪で対応します。",
};

export default function ServiceListPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Our Services" ja="業務内容" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <FadeUp>
            <p className="text-sm text-stone-500 leading-[2.4] max-w-2xl font-light mb-16">
              東大阪市で活動している阿佐工務店は、お住まいのことなら何でも対応できる自信があります。その理由は、20年以上の実績と経験があるからこそ。お客様の理想を、当社で叶えてみせます。まずは、お気軽にお問い合わせください。
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-x-10 gap-y-16">
            {services.map((svc, i) => (
              <FadeUp key={svc.id} delay={i * 0.07}>
                <Link href={`/service/${svc.id}`} className="group flex gap-6">
                  <div className="relative shrink-0 overflow-hidden" style={{ width: 140, height: 105 }}>
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {svc.subtitle}
                    </p>
                    <h2 className="text-base text-stone-800 mb-2 group-hover:text-[#8A6A43] transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                      {svc.title}
                    </h2>
                    <p className="text-xs text-stone-400 leading-[1.9] font-light line-clamp-2">{svc.description}</p>
                    <span className="flex items-center gap-1.5 mt-3 text-[10px] tracking-widest uppercase text-[#8A6A43] group-hover:gap-3 transition-all" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      詳細を見る <ArrowRight size={10} />
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </section>

        <div className="bg-[#F7F3EA] py-12 text-center">
          <Link href="/contact" className="inline-flex items-center gap-3 bg-[#8A6A43] text-white text-xs tracking-widest px-10 py-4 hover:bg-[#6E5234] transition-colors">
            まずはお気軽にお問い合わせください
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
