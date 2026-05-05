"use client";
import Image from "next/image";
import Link from "next/link";
import { works } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import { FadeUp } from "./MotionWrapper";
import { ArrowRight } from "lucide-react";

export default function WorksSection() {
  return (
    <section id="works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <SectionTitle en="Works" ja="施工事例" />
            <a
              href="/#works"
              className="flex items-center gap-2 text-xs tracking-widest uppercase text-stone-400 hover:text-[#8A6A43] transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              View all works <ArrowRight size={12} />
            </a>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {works.map((work, i) => (
            <FadeUp key={work.id} delay={i * 0.12}>
              <Link href={`/works/${work.id}`} className="group block">
                <div className="relative overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500" />
                </div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  {work.tags.map((tag) => (
                    <span key={tag} className="text-[9px] tracking-widest text-[#8A6A43] border border-[#D4B896] px-2 py-0.5 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-stone-300 mb-1">{work.date}</p>
                <h3
                  className="text-sm text-stone-800 leading-relaxed group-hover:text-[#8A6A43] transition-colors"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {work.title}
                </h3>
                <p className="mt-2 text-xs text-stone-400 leading-[2] font-light">{work.description}</p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
