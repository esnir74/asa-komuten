import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { services, company } from "@/lib/data";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Phone, Mail } from "lucide-react";

export function generateStaticParams() {
  return services.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const svc = services.find((s) => s.id === id);
  if (!svc) return {};
  return {
    title: `${svc.title} | 阿佐工務店`,
    description: svc.description,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const svc = services.find((s) => s.id === id);
  if (!svc) notFound();

  const related = services.filter((s) => s.id !== svc.id).slice(0, 3);

  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3] min-h-screen">
        <div className="relative h-72 md:h-96 overflow-hidden">
          <Image src={svc.image} alt={svc.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 h-full flex flex-col justify-end pb-12 px-8 max-w-5xl mx-auto">
            <Link
              href="/service"
              className="flex items-center gap-2 text-white/60 text-xs tracking-widest uppercase mb-4 hover:text-white transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <ArrowLeft size={12} /> Our Services
            </Link>
            <p className="text-xs tracking-[0.4em] uppercase text-white/50 mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {svc.subtitle}
            </p>
            <h1 className="text-3xl md:text-5xl font-light text-white tracking-wider" style={{ fontFamily: "'Noto Serif JP', serif" }}>
              {svc.title}
            </h1>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="md:col-span-2">
              <p className="text-sm text-stone-600 leading-[2.2] font-light mb-8 border-l-2 border-[#8A6A43] pl-6">
                {svc.description}
              </p>
              <div className="text-sm text-stone-600 leading-[2.4] font-light whitespace-pre-line">
                {svc.detail}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="bg-white border border-[#E5DED2] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Contact
                </p>
                <p className="text-xs text-stone-500 leading-relaxed mb-5 font-light">
                  まずはお気軽にご相談ください。
                </p>
                <a href={`tel:${company.mobile}`} className="flex items-center gap-2 text-sm text-stone-700 mb-2 hover:text-[#8A6A43] transition-colors">
                  <Phone size={14} className="text-[#8A6A43]" />{company.mobile}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-xs text-stone-400 hover:text-[#8A6A43] transition-colors">
                  <Mail size={12} className="text-[#8A6A43]" />{company.email}
                </a>
                <p className="mt-4 text-[10px] text-stone-300">{company.hours}（{company.holiday}定休）</p>
              </div>

              <div className="bg-white border border-[#E5DED2] p-6">
                <p className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Other Services
                </p>
                <ul className="space-y-3">
                  {related.map((r) => (
                    <li key={r.id}>
                      <Link href={`/service/${r.id}`} className="flex items-center gap-2 text-xs text-stone-500 hover:text-[#8A6A43] transition-colors">
                        <span className="w-1 h-1 rounded-full bg-[#D4B896] shrink-0" />{r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>

        <div className="bg-[#1E1E1B] py-16 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-stone-500 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Contact
          </p>
          <p className="text-xl text-stone-200 mb-8 tracking-wider" style={{ fontFamily: "'Noto Serif JP', serif" }}>
            お気軽にご相談ください。
          </p>
          <a href={`tel:${company.mobile}`} className="inline-flex items-center gap-3 border border-stone-500 text-stone-200 text-xs tracking-widest px-10 py-4 hover:bg-stone-700 transition-colors">
            <Phone size={14} />{company.mobile}
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
