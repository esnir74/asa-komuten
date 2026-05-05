import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return blogs.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = blogs.find((b) => b.id === id);
  if (!post) return {};
  return {
    title: `${post.title} | 阿佐工務店のマメ知識`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = blogs.find((b) => b.id === id);
  if (!post) notFound();

  const related = blogs.filter((b) => b.id !== post.id);

  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3] min-h-screen">
        <div className="bg-[#1E1E1B] pt-32 pb-12 px-6">
          <div className="max-w-5xl mx-auto">
            <Link
              href="/blog"
              className="flex items-center gap-2 text-xs tracking-widest uppercase text-stone-400 hover:text-stone-200 transition-colors mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <ArrowLeft size={12} /> Blog
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[9px] tracking-widest uppercase text-[#8A6A43] border border-stone-600 px-2 py-0.5">{post.category}</span>
              <span className="text-xs text-stone-400">{post.date}</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-light text-stone-100 tracking-wider leading-snug max-w-3xl" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              {post.title}
            </h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-16">
            <article className="md:col-span-2">
              <div className="relative mb-10" style={{ aspectRatio: "16/9" }}>
                <Image src={post.image} alt={post.title} fill className="object-cover" />
              </div>
              <p className="text-sm text-stone-600 leading-[2.2] font-light border-l-2 border-[#8A6A43] pl-5 mb-10">{post.excerpt}</p>
              <div className="text-sm text-stone-600 leading-[2.5] font-light whitespace-pre-line">{post.content}</div>
              <div className="mt-16 pt-8 border-t border-[#E5DED2]">
                <Link href="/blog" className="flex items-center gap-2 text-xs tracking-widest uppercase text-stone-400 hover:text-[#8A6A43] transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  <ArrowLeft size={12} /> ブログ一覧に戻る
                </Link>
              </div>
            </article>

            <aside className="space-y-6">
              <div className="bg-white border border-[#E5DED2] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Other Posts</p>
                <ul className="space-y-5">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={`/blog/${r.id}`} className="group flex gap-3">
                        <div className="relative w-16 h-12 shrink-0 overflow-hidden">
                          <Image src={r.image} alt={r.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div>
                          <p className="text-[9px] text-stone-300 mb-0.5">{r.date}</p>
                          <span className="text-[11px] text-stone-500 group-hover:text-[#8A6A43] transition-colors leading-snug block">{r.title}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#1E1E1B] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-500 mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Contact</p>
                <p className="text-xs text-stone-400 leading-relaxed mb-4 font-light">お住まいのお悩みはお気軽にご相談ください。</p>
                <Link href="/contact" className="block text-center border border-stone-600 text-stone-300 text-xs tracking-widest py-3 hover:bg-stone-700 transition-colors">
                  お問い合わせ
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
