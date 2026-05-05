import { strengths } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import { FadeUp } from "./MotionWrapper";
import { Wrench, Users, MapPin, Shield } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Wrench: <Wrench size={22} className="text-[#8A6A43]" />,
  Users: <Users size={22} className="text-[#8A6A43]" />,
  MapPin: <MapPin size={22} className="text-[#8A6A43]" />,
  Shield: <Shield size={22} className="text-[#8A6A43]" />,
};

export default function StrengthSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Our Strengths" ja="選ばれる理由" center />
        </FadeUp>

        <div className="mt-16 grid md:grid-cols-4 gap-6">
          {strengths.map((s, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <div className="group border border-[#E5DED2] p-8 hover:-translate-y-1.5 transition-transform duration-300 hover:shadow-md hover:shadow-stone-100">
                <div className="mb-5">{iconMap[s.icon]}</div>
                <p
                  className="text-[10px] tracking-[0.35em] uppercase text-stone-300 mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {s.subtitle}
                </p>
                <h3
                  className="text-base text-stone-800 mb-4 leading-snug"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {s.title}
                </h3>
                <p className="text-xs text-stone-500 leading-[2] font-light">{s.description}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
