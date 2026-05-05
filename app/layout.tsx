import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "阿佐工務店 | 東大阪のリフォーム・雨漏り・内装工事",
  description: "東大阪を中心に関西一円で活動する阿佐工務店。水回りリフォーム・内装・外壁・雨漏りなど、20年以上の実績と経験で丁寧に対応します。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
