import Image from "next/image";
import { company } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import { FadeUp, SlideRight } from "./MotionWrapper";

const rows = [
  { label: "社名", value: company.name },
  { label: "代表者", value: company.representative },
  { label: "電話番号", value: `事務所：${company.tel} / 職人直通：${company.mobile}` },
  { label: "住所", value: company.address },
  { label: "営業時間", value: `${company.hours}（定休日：${company.holiday}）` },
  { label: "メール", value: company.email },
  { label: "対応エリア", value: company.area },
  { label: "取扱メーカー", value: company.makers },
];

export default function CompanySection() {
  return (
    <section id="company" className="py-24 bg-[#1E1E1B]">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Company" ja="会社概要" light />
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-2 gap-16 items-start">
          <FadeUp>
            <table className="w-full">
              <tbody className="divide-y divide-stone-700">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-4 pr-6 text-xs text-stone-400 tracking-widest align-top w-24 shrink-0">
                      {row.label}
                    </td>
                    <td className="py-4 text-sm text-stone-200 leading-relaxed font-light">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </FadeUp>

          <SlideRight>
            <div className="relative h-[400px] md:h-[480px]">
              <Image
                src="/34203534_s.jpg"
                alt="阿佐工務店の外観"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 border border-stone-600" />
            </div>
            <p className="mt-6 text-xs text-stone-500 leading-loose font-light">
              当社のホームページをご覧いただき、誠にありがとうございます。
              お客様からのご要望やお悩みは多種多様。1つでも多くのことを解決したいと考えております。
              今までの経験を最大限に活かし、お客様にご満足いただける提案と施工をし続けてまいります。
            </p>
          </SlideRight>
        </div>
      </div>
    </section>
  );
}
