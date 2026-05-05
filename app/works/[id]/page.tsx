import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { works, company } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Phone } from "lucide-react";

export function generateStaticParams() {
  return works.map((w) => ({ id: w.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const work = works.find((w) => w.id === id);
  if (!work) return {};
  return {
    title: `${work.title} | 施工事例 | 阿佐工務店`,
    description: work.description,
  };
}

export default async function WorkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const work = works.find((w) => w.id === id);
  if (!work) notFound();

  const related = works.filter((w) => w.id !== work.id);

  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3] min-h-screen">
        <div className="relative h-72 md:h-[480px] overflow-hidden">
          <Image src={work.image} alt={work.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 h-full flex flex-col justify-end pb-12 px-8 max-w-5xl mx-auto">
            <Link
              href="/works"
              className="flex items-center gap-2 text-white/60 text-xs tracking-widest uppercase mb-4 hover:text-white transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <ArrowLeft size={12} /> Works
            </Link>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {work.tags.map((tag) => (
                <span key={tag} className="text-[9px] tracking-widest text-white/70 border border-white/30 px-2 py-0.5">{tag}</span>
              ))}
            </div>
            <h1 className="text-2xl md:text-4xl font-light text-white tracking-wider leading-snug" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              {work.title}
            </h1>
            <p className="mt-2 text-xs text-white/50">{work.date}</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2">
              <p className="text-sm text-stone-600 leading-[2.2] font-light mb-10 border-l-2 border-[#8A6A43] pl-6">
                {work.description}
              </p>
              <div className="relative mb-10" style={{ aspectRatio: "16/9" }}>
                <Image src={work.image} alt={work.title} fill className="object-cover" />
              </div>
              <div className="text-sm text-stone-600 leading-[2.4] font-light whitespace-pre-line">
                {work.detail}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-white border border-[#E5DED2] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-5" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Work Info
                </p>
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] text-stone-300 mb-1">施工日</p>
                    <p className="text-xs text-stone-600">{work.date}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-stone-300 mb-1">カテゴリ</p>
                    <div className="flex flex-wrap gap-1.5">
                      {work.tags.map((tag) => (
                        <span key={tag} className="text-[9px] text-[#8A6A43] border border-[#D4B896] px-2 py-0.5">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E5DED2] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Other Works
                </p>
                <ul className="space-y-4">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={`/works/${r.id}`} className="group flex gap-3">
                        <div className="relative w-16 h-12 shrink-0 overflow-hidden">
                          <Image src={r.image} alt={r.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <span className="text-[11px] text-stone-500 group-hover:text-[#8A6A43] transition-colors leading-snug">{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#1E1E1B] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-500 mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Contact
                </p>
                <p className="text-xs text-stone-400 leading-relaxed mb-4 font-light">同じようなご要望もお気軽にご相談ください。</p>
                <a href={`tel:${company.mobile}`} className="flex items-center gap-2 text-sm text-stone-200 hover:text-white transition-colors">
                  <Phone size={13} className="text-[#8A6A43]" />{company.mobile}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
