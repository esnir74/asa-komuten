import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { works } from "@/lib/data";

export const metadata = {
  title: "施工事例 | 阿佐工務店",
  description: "阿佐工務店の施工事例一覧。東大阪を中心に外構・店舗リフォーム・水回りなど多数の実績があります。",
};

export default function WorksListPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Works" ja="施工事例" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <FadeUp>
            <p className="text-sm text-stone-500 leading-[2.4] max-w-2xl font-light mb-16">
              これまでに手がけた施工事例をご紹介します。外構・フェンスから店舗リフォーム、水回りまで、どんなご要望にも対応してまいりました。
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-8">
            {works.map((work, i) => (
              <FadeUp key={work.id} delay={i * 0.1}>
                <Link href={`/works/${work.id}`} className="group block">
                  <div className="relative overflow-hidden mb-4" style={{ aspectRatio: "4/3" }}>
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500" />
                  </div>
                  <div className="flex gap-1.5 flex-wrap mb-2">
                    {work.tags.map((tag) => (
                      <span key={tag} className="text-[9px] tracking-widest text-[#8A6A43] border border-[#D4B896] px-2 py-0.5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-stone-300 mb-1">{work.date}</p>
                  <h2 className="text-sm text-stone-800 leading-snug group-hover:text-[#8A6A43] transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                    {work.title}
                  </h2>
                  <p className="mt-2 text-xs text-stone-400 leading-[1.9] font-light">{work.description}</p>
                </Link>
              </FadeUp>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
