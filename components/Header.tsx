"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/service" },
  { label: "Works", href: "/works" },
  { label: "Blog", href: "/blog" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-none">
            <span
              className={`text-[10px] tracking-[0.35em] uppercase transition-colors ${
                scrolled ? "text-stone-400" : "text-stone-300"
              }`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Asa Koumuten
            </span>
            <span
              className={`text-lg font-medium tracking-widest transition-colors ${
                scrolled ? "text-stone-800" : "text-white"
              }`}
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              阿佐工務店
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-widest uppercase transition-colors hover:opacity-60 ${
                  scrolled ? "text-stone-600" : "text-white/90"
                }`}
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75rem", letterSpacing: "0.15em" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`flex items-center gap-1.5 text-xs border px-4 py-2 transition-all hover:bg-[#8A6A43] hover:border-[#8A6A43] hover:text-white ${
                scrolled
                  ? "border-[#8A6A43] text-[#8A6A43]"
                  : "border-white/60 text-white"
              }`}
            >
              <Phone size={12} />
              <span style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>お問い合わせ</span>
            </Link>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニュー"
          >
            {menuOpen ? (
              <X size={22} className={scrolled ? "text-stone-800" : "text-white"} />
            ) : (
              <Menu size={22} className={scrolled ? "text-stone-800" : "text-white"} />
            )}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/97 backdrop-blur-sm flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-stone-700 text-sm tracking-[0.3em] uppercase hover:text-[#8A6A43] transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
