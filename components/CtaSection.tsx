import { FadeUp } from "./MotionWrapper";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { company } from "@/lib/data";

export default function CtaSection() {
  return (
    <section id="contact" className="py-28 bg-[#F7F3EA]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <FadeUp>
          <p
            className="text-xs tracking-[0.5em] uppercase text-stone-300 mb-5"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact Us
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-stone-800 tracking-wider leading-tight mb-6"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            お気軽に<br className="md:hidden" />ご相談ください。
          </h2>
          <p className="text-sm text-stone-400 leading-loose mb-14 font-light">
            東大阪を中心に関西一円でフットワーク軽くお伺いします。
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-5 mb-12">
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-3 bg-[#8A6A43] text-white text-xs tracking-widest px-10 py-4 hover:bg-[#6E5234] transition-colors w-full md:w-auto justify-center"
            >
              <Mail size={14} />
              <span>メールで問い合わせ</span>
              <ArrowRight size={12} />
            </a>
            <a
              href={`tel:${company.mobile}`}
              className="flex items-center gap-3 border border-stone-300 text-stone-600 text-xs tracking-widest px-10 py-4 hover:border-[#8A6A43] hover:text-[#8A6A43] transition-colors w-full md:w-auto justify-center"
            >
              <Phone size={14} />
              <span>電話で問い合わせ</span>
            </a>
          </div>

          <div className="border-t border-[#E5DED2] pt-10">
            <p className="text-xs text-stone-400 mb-1">職人直通</p>
            <p
              className="text-3xl text-stone-700 tracking-wider"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {company.mobile}
            </p>
            <p className="text-xs text-stone-300 mt-2">{company.hours}（{company.holiday}定休）</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
