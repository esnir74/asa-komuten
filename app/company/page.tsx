import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { FadeUp, SlideRight } from "@/components/MotionWrapper";
import { company } from "@/lib/data";

export const metadata = {
  title: "会社概要 | 阿佐工務店",
  description: "阿佐工務店の会社概要。大阪府東大阪市花園西町2-7-4。代表阿佐勝廣、独立20年以上の実績。",
};

const rows = [
  { label: "社名", value: company.name },
  { label: "代表者", value: company.representative },
  { label: "電話番号（事務所）", value: company.tel },
  { label: "電話番号（職人直通）", value: company.mobile },
  { label: "FAX", value: company.fax },
  { label: "住所", value: company.address },
  { label: "営業時間", value: `${company.hours}（定休日：${company.holiday}）` },
  { label: "メールアドレス", value: company.email },
  { label: "業務内容", value: "水回りリフォーム・内装リフォーム・外壁工事・屋根工事・雨漏り修理・外構・エクステリア・店舗リフォーム" },
  { label: "対応エリア", value: "東大阪を中心に関西一円でお伺いします。まずはお問い合わせください。" },
  { label: "取扱メーカー", value: company.makers },
];

export default function CompanyPage() {
  return (
    <>
      <Header />
      <main className="bg-[#FAF8F3]">
        <PageHero en="Company" ja="会社概要" bg="bg-[#1E1E1B]" />

        <section className="py-20 max-w-5xl mx-auto px-6">
          <FadeUp>
            <p className="text-sm text-stone-500 leading-[2.4] max-w-2xl font-light mb-16">
              当社のホームページをご覧いただき、誠にありがとうございます。代表の阿佐は、独立して20年以上。その10年後には、息子も同じ業界に入り親子二人三脚で業務に取り組んでいます。お客様からのご要望やお悩みは多種多様。1つでも多くのことを解決したいと考えております。今までの経験を最大限に活かし、お客様にご満足いただける提案と施工をし続けてまいります。
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeUp>
              <table className="w-full">
                <tbody className="divide-y divide-[#E5DED2]">
                  {rows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-4 pr-6 text-xs text-stone-400 tracking-wide align-top w-40 shrink-0 font-light">
                        {row.label}
                      </td>
                      <td className="py-4 text-sm text-stone-700 leading-relaxed font-light">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </FadeUp>

            <SlideRight className="space-y-6">
              <div className="relative h-72 md:h-80">
                <Image src="/34203534_s.jpg" alt="阿佐工務店" fill className="object-cover" />
              </div>
              <div className="relative h-56">
                <Image src="/34318907_m.jpg" alt="施工イメージ" fill className="object-cover" />
              </div>
              <div className="bg-stone-800 p-6">
                <p className="text-xs text-stone-300 leading-loose font-light">
                  東大阪を中心に関西一円でお伺いします。<br />
                  まずはお問い合わせください。
                </p>
                <a href={`tel:${company.mobile}`} className="block mt-4 text-lg text-white tracking-wider hover:text-[#D4B896] transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {company.mobile}
                </a>
                <p className="text-[10px] text-stone-500 mt-1">{company.hours}（{company.holiday}定休）</p>
              </div>
            </SlideRight>
          </div>
        </section>

        <div className="bg-white py-16">
          <div className="max-w-5xl mx-auto px-6">
            <FadeUp>
              <h2 className="text-base text-stone-600 tracking-wide mb-8" style={{ fontFamily: "'Noto Serif JP', serif" }}>アクセス</h2>
              <p className="text-sm text-stone-500 mb-2 font-light">{company.address}</p>
              <p className="text-xs text-stone-300 font-light">東大阪市花園西町2丁目7番地4</p>
            </FadeUp>
          </div>
        </div>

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
