import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/MotionWrapper";
import { company } from "@/lib/data";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "お問い合わせ | 阿佐工務店",
  description: "阿佐工務店へのお問い合わせ。東大阪を中心にリフォーム・雨漏り・外壁工事のご相談を承ります。",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Contact" ja="お問い合わせ" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <FadeUp>
            <p className="text-sm text-stone-500 leading-[2.4] font-light mb-16 max-w-2xl">
              お住まいのお悩みやご質問は、お気軽にご連絡ください。東大阪を中心に関西一円でお伺いします。
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-16">
            <FadeUp>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Phone
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Phone size={14} className="text-[#8A6A43] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-stone-400 mb-0.5 font-light">事務所</p>
                        <a href={`tel:${company.tel}`} className="text-lg text-stone-700 hover:text-[#8A6A43] transition-colors tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {company.tel}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={14} className="text-[#8A6A43] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-stone-400 mb-0.5 font-light">職人直通</p>
                        <a href={`tel:${company.mobile}`} className="text-lg text-stone-700 hover:text-[#8A6A43] transition-colors tracking-wider" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                          {company.mobile}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-[#E5DED2]" />

                <div>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Email
                  </p>
                  <div className="flex items-center gap-3">
                    <Mail size={14} className="text-[#8A6A43] shrink-0" />
                    <a href={`mailto:${company.email}`} className="text-sm text-stone-600 hover:text-[#8A6A43] transition-colors">
                      {company.email}
                    </a>
                  </div>
                </div>

                <div className="h-px bg-[#E5DED2]" />

                <div>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Address
                  </p>
                  <div className="flex items-start gap-3">
                    <MapPin size={14} className="text-[#8A6A43] mt-0.5 shrink-0" />
                    <p className="text-sm text-stone-600 leading-relaxed font-light">{company.address}</p>
                  </div>
                </div>

                <div className="h-px bg-[#E5DED2]" />

                <div>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Hours
                  </p>
                  <div className="flex items-center gap-3">
                    <Clock size={14} className="text-[#8A6A43] shrink-0" />
                    <p className="text-sm text-stone-600 font-light">{company.hours}（{company.holiday}定休）</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="bg-white border border-[#E5DED2] p-8 h-full">
                <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Message Form
                </p>
                <form className="space-y-6">
                  <div>
                    <label className="block text-xs text-stone-400 tracking-widest mb-2 font-light">お名前 <span className="text-[#8A6A43]">*</span></label>
                    <input
                      type="text"
                      className="w-full border border-[#E5DED2] bg-[#FAF8F3] px-4 py-3 text-sm text-stone-700 outline-none focus:border-[#8A6A43] transition-colors"
                      placeholder="阿佐 太郎"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-400 tracking-widest mb-2 font-light">電話番号</label>
                    <input
                      type="tel"
                      className="w-full border border-[#E5DED2] bg-[#FAF8F3] px-4 py-3 text-sm text-stone-700 outline-none focus:border-[#8A6A43] transition-colors"
                      placeholder="090-0000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-400 tracking-widest mb-2 font-light">メールアドレス <span className="text-[#8A6A43]">*</span></label>
                    <input
                      type="email"
                      className="w-full border border-[#E5DED2] bg-[#FAF8F3] px-4 py-3 text-sm text-stone-700 outline-none focus:border-[#8A6A43] transition-colors"
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-stone-400 tracking-widest mb-2 font-light">お問い合わせ内容 <span className="text-[#8A6A43]">*</span></label>
                    <textarea
                      rows={5}
                      className="w-full border border-[#E5DED2] bg-[#FAF8F3] px-4 py-3 text-sm text-stone-700 outline-none focus:border-[#8A6A43] transition-colors resize-none"
                      placeholder="ご相談内容をご記入ください"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#8A6A43] text-white text-xs tracking-widest py-4 hover:bg-[#6E5234] transition-colors"
                  >
                    送信する
                  </button>
                  <p className="text-[10px] text-stone-300 text-center font-light leading-relaxed">
                    ※このフォームはデモ用です。実際の送信機能は別途設定が必要です。
                  </p>
                </form>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
