import Image from "next/image";
import { blogs } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import { FadeUp } from "./MotionWrapper";
import { ArrowRight } from "lucide-react";

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 bg-[#FAF8F3]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <SectionTitle en="Blog" ja="阿佐工務店のマメ知識" />
            <a
              href="/#"
              className="flex items-center gap-2 text-xs tracking-widest uppercase text-stone-400 hover:text-[#8A6A43] transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              View all <ArrowRight size={12} />
            </a>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((post, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <article className="group cursor-pointer bg-white">
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:brightness-110 transition-all duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[9px] tracking-widest uppercase text-[#8A6A43] border border-[#D4B896] px-2 py-0.5">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-stone-300">{post.date}</span>
                  </div>
                  <h3
                    className="text-sm text-stone-800 leading-relaxed mb-3 group-hover:text-[#8A6A43] transition-colors"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-xs text-stone-400 leading-[2] font-light">{post.excerpt}</p>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
