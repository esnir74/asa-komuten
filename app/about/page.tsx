import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp, SlideRight } from "@/components/MotionWrapper";
import { strengths } from "@/lib/data";
import { Wrench, Users, MapPin, Shield } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Wrench: <Wrench size={20} className="text-[#8A6A43]" />,
  Users: <Users size={20} className="text-[#8A6A43]" />,
  MapPin: <MapPin size={20} className="text-[#8A6A43]" />,
  Shield: <Shield size={20} className="text-[#8A6A43]" />,
};

export const metadata = {
  title: "当社のこだわり | 阿佐工務店",
  description: "東大阪で活動している阿佐工務店のこだわりをご紹介します。掃除に始まり掃除に終わる、迅速丁寧な対応、完璧な仕上がりを目指して。",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Our Philosophy" ja="当社のこだわり" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <FadeUp>
            <p className="text-sm text-stone-500 leading-[2.4] max-w-2xl font-light mb-16">
              東大阪で活動している『阿佐工務店』です。リフォーム・雨漏り・クロス張り替えなら当社にお任せください！<br /><br />
              代表の阿佐は、独立して20年以上。その10年後には、息子も同じ業界に入り親子二人三脚で業務に取り組んでいます。リフォームをどこに頼んでいいかわからないお客様は沢山いらっしゃると思います。だからこそホームページを立ち上げました。<br /><br />
              当社では、お住まいのお悩みや疑問をお客様と一緒になって考え解決してまいります。
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-20 mb-20">
            <SlideRight>
              <div className="relative h-80 md:h-[420px]">
                <Image src="/23558644_s.jpg" alt="施工イメージ" fill className="object-cover" />
              </div>
            </SlideRight>
            <FadeUp className="flex flex-col justify-center">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#8A6A43] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>01</p>
              <h2 className="text-xl text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>掃除に始まり、掃除に終わります</h2>
              <p className="text-sm text-stone-500 leading-[2.2] font-light">
                技術と経験は非常に大切なことだと考えています。しかし、技術だけを磨いてしまった結果、基本的なことを疎かにしてしまう業者がいるのも事実です。当社は、初心を忘れることなく基本を徹底しています。特に、清掃は完璧といえるくらいまで行います。お客様に気持ち良くお引き渡しができるように、全力で取り組んでまいります。
              </p>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-2 gap-20 mb-20">
            <FadeUp className="flex flex-col justify-center md:order-1">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#8A6A43] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>02</p>
              <h2 className="text-xl text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>迅速丁寧な対応</h2>
              <p className="text-sm text-stone-500 leading-[2.2] font-light">
                当社は、迅速丁寧な提案と施工を心がけています。スピーディーな施工をすることにより、工期の短縮に繋がります。お客様のお悩みや疑問をお聞きする機会をこまめに作ることで、満足度を高められるようにしております。
              </p>
            </FadeUp>
            <SlideRight className="md:order-2">
              <div className="relative h-80 md:h-[420px]">
                <Image src="/22875445_s.jpg" alt="丁寧な施工" fill className="object-cover" />
              </div>
            </SlideRight>
          </div>

          <div className="grid md:grid-cols-2 gap-20 mb-20">
            <SlideRight>
              <div className="relative h-80 md:h-[420px]">
                <Image src="/34203534_s.jpg" alt="完璧な仕上がり" fill className="object-cover" />
              </div>
            </SlideRight>
            <FadeUp className="flex flex-col justify-center">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#8A6A43] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>03</p>
              <h2 className="text-xl text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>完璧な仕上がりを目指して</h2>
              <p className="text-sm text-stone-500 leading-[2.2] font-light">
                いただいたご依頼には、全力でお応えします。どんな小さな工事でも手を抜くことは一切ありません。万が一、気になることがあれば遠慮なくお申しつけください。責任を持って最後まで対応いたします。1軒1軒、完璧な仕上がりを目指し、お客様にご満足いただけるように努力します。
              </p>
            </FadeUp>
          </div>

          <div className="grid md:grid-cols-2 gap-20 mb-20">
            <FadeUp className="flex flex-col justify-center md:order-1">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#8A6A43] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>04</p>
              <h2 className="text-xl text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>地域密着</h2>
              <p className="text-sm text-stone-500 leading-[2.2] font-light">
                東大阪を中心に地域密着で活動している当社。ちょっとしたお悩みやご相談なども、ご連絡いただければ喜んでお応えします。フットワーク軽くお伺いしますので、お気軽にお問い合わせください。
              </p>
            </FadeUp>
            <SlideRight className="md:order-2">
              <div className="relative h-80 md:h-[420px]">
                <Image src="/24462706_s.jpg" alt="地域密着" fill className="object-cover" />
              </div>
            </SlideRight>
          </div>

          <div className="grid md:grid-cols-2 gap-20">
            <SlideRight>
              <div className="relative h-80 md:h-[420px]">
                <Image src="/3727372_s.jpg" alt="アフターフォロー" fill className="object-cover" />
              </div>
            </SlideRight>
            <FadeUp className="flex flex-col justify-center">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#8A6A43] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>05</p>
              <h2 className="text-xl text-stone-800 mb-5 tracking-wide" style={{ fontFamily: "'Noto Serif JP', serif" }}>アフターフォロー</h2>
              <p className="text-sm text-stone-500 leading-[2.2] font-light">
                工事が終わってからが、お客様との本当のお付き合いのはじまりだと当社は考えています。どんなに素敵なリフォームが完成しても、経年劣化により建物全体に問題が発生することは避けられません。そんな時、気軽に当社にお問い合わせいただけるような環境づくりを目指しています。
              </p>
            </FadeUp>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="max-w-5xl mx-auto px-6">
            <FadeUp>
              <p className="text-[10px] tracking-[0.4em] uppercase text-stone-300 mb-8 text-center" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Our Strengths</p>
            </FadeUp>
            <div className="grid md:grid-cols-4 gap-6">
              {strengths.map((s, i) => (
                <FadeUp key={i} delay={i * 0.1}>
                  <div className="border border-[#E5DED2] p-6">
                    <div className="mb-4">{iconMap[s.icon]}</div>
                    <h3 className="text-sm text-stone-800 mb-3" style={{ fontFamily: "'Noto Serif JP', serif" }}>{s.title}</h3>
                    <p className="text-xs text-stone-400 leading-[2] font-light">{s.description}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        <div className="bg-[#F7F3EA] py-12 text-center">
          <Link href="/contact" className="inline-flex items-center gap-3 bg-[#8A6A43] text-white text-xs tracking-widest px-10 py-4 hover:bg-[#6E5234] transition-colors">
            お問い合わせはこちら
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
