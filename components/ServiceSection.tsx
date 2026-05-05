"use client";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import { FadeUp } from "./MotionWrapper";
import { ArrowRight } from "lucide-react";

export default function ServiceSection() {
  return (
    <section id="service" className="py-24 bg-[#F7F3EA]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <SectionTitle en="Our Services" ja="業務内容" />
            <p className="text-xs text-stone-400 max-w-xs leading-relaxed font-light">
              東大阪市で活動している阿佐工務店は、お住まいのことなら何でも対応できる自信があります。<br />
              その理由は、20年以上の実績と経験があるからこそ。
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-x-6 gap-y-10">
          {services.map((svc, i) => (
            <FadeUp key={svc.id} delay={i * 0.08}>
              <Link href={`/service/${svc.id}`} className="group block">
                <div className="relative overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p
                  className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {svc.subtitle}
                </p>
                <h3
                  className="text-base text-stone-800 mb-2"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {svc.title}
                </h3>
                <p className="text-xs text-stone-500 leading-[2] font-light line-clamp-3">{svc.description}</p>
                <span className="flex items-center gap-1.5 mt-4 text-[10px] tracking-widest uppercase text-[#8A6A43] group-hover:gap-3 transition-all">
                  <span style={{ fontFamily: "'Cormorant Garamond', serif" }}>詳細を見る</span>
                  <ArrowRight size={10} />
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
