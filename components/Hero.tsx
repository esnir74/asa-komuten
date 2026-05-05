"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/34318907_m.jpg"
          alt="阿佐工務店の施工イメージ"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-end pb-28 px-8 md:px-20 max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs tracking-[0.5em] uppercase text-white/60 mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Since 2000 — Higashiosaka, Osaka
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-wider mb-6"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          理想の住まいを
          <br />
          実現します。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm md:text-base text-white/75 leading-loose max-w-md"
          style={{ fontFamily: "'Noto Sans JP', sans-serif", fontWeight: 300 }}
        >
          20年以上の実績と経験で、
          <br />
          お住まいのあらゆるお悩みに向き合います。
        </motion.p>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-[10px] tracking-[0.3em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Scroll
        </span>
        <ChevronDown size={16} className="text-white/50" />
      </motion.div>
    </section>
  );
}
