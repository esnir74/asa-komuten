import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { blogs } from "@/lib/data";

export const metadata = {
  title: "阿佐工務店のマメ知識 | 阿佐工務店",
  description: "東大阪の阿佐工務店による、住まいのお役立ち情報・マメ知識ブログ。外壁・雨漏り・台風対策など。",
};

export default function BlogListPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Blog" ja="阿佐工務店のマメ知識" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((post, i) => (
              <FadeUp key={post.id} delay={i * 0.1}>
                <Link href={`/blog/${post.id}`} className="group block bg-white">
                  <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:brightness-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[9px] tracking-widest uppercase text-[#8A6A43] border border-[#D4B896] px-2 py-0.5">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-stone-300">{post.date}</span>
                    </div>
                    <h2 className="text-sm text-stone-800 leading-relaxed mb-3 group-hover:text-[#8A6A43] transition-colors" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                      {post.title}
                    </h2>
                    <p className="text-xs text-stone-400 leading-[1.9] font-light">{post.excerpt}</p>
                  </div>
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
