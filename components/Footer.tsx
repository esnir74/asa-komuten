import Link from "next/link";
import { company } from "@/lib/data";

const footerLinks = [
  { label: "当社のこだわり", href: "/#about" },
  { label: "業務内容", href: "/#service" },
  { label: "施工事例", href: "/#works" },
  { label: "マメ知識", href: "/#blog" },
  { label: "会社概要", href: "/#company" },
  { label: "お問い合わせ", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#141412] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-stone-800">
          <div>
            <p
              className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Asa Koumuten
            </p>
            <p
              className="text-xl text-stone-200 tracking-widest mb-5"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              阿佐工務店
            </p>
            <p className="text-xs text-stone-500 leading-[2.2] font-light">
              東大阪を中心に関西一円で活動する工務店です。
              <br />
              水回りからリフォーム・雨漏り・外壁工事まで、
              <br />
              20年以上の実績でお住まいを守ります。
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-stone-500 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Site Map
            </p>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-stone-400 hover:text-stone-200 transition-colors tracking-wider"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-stone-500 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Contact
            </p>
            <div className="space-y-3 text-xs text-stone-400 font-light leading-relaxed">
              <p>{company.address}</p>
              <p>TEL: {company.tel}</p>
              <p>職人直通: {company.mobile}</p>
              <p>{company.email}</p>
              <p className="text-stone-500">{company.hours}（{company.holiday}定休）</p>
            </div>
            <a
              href="https://www.facebook.com/asakoumuten/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-[10px] tracking-widest uppercase text-stone-500 border border-stone-700 px-4 py-2 hover:border-stone-500 transition-colors"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Facebook
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-[10px] text-stone-600 tracking-widest">
          © {new Date().getFullYear()} 阿佐工務店 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
