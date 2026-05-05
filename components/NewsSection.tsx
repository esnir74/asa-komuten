import { news } from "@/lib/data";
import { FadeUp } from "./MotionWrapper";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NewsSection() {
  return (
    <section className="bg-white py-12 border-b border-stone-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <p
            className="text-xs tracking-[0.4em] uppercase text-stone-400 md:w-24 shrink-0"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            News
          </p>
          <div className="flex-1 divide-y divide-stone-100">
            {news.map((item, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <Link
                  href="/#"
                  className="flex items-baseline gap-6 py-4 group hover:pl-2 transition-all duration-300"
                >
                  <span className="text-xs text-stone-400 shrink-0">{item.date}</span>
                  <span className="text-[10px] tracking-widest uppercase text-[#8A6A43] border border-[#D4B896] px-2 py-0.5 shrink-0">
                    {item.category}
                  </span>
                  <span className="text-sm text-stone-700 group-hover:text-[#8A6A43] transition-colors leading-relaxed">
                    {item.title}
                  </span>
                </Link>
              </FadeUp>
            ))}
          </div>
          <Link
            href="/#"
            className="flex items-center gap-2 text-xs tracking-widest uppercase text-stone-400 hover:text-[#8A6A43] transition-colors shrink-0"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            View more <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
