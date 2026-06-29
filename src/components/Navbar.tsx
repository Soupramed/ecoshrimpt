"use client";

import Link from "next/link";
import Image from "next/image";
import { User, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = isHome && !scrolled
    ? "bg-transparent text-white border-transparent"
    : "glass-strong text-foreground border-gray-100";

  const textColor = isHome && !scrolled ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-ocean";
  const logoColor = isHome && !scrolled ? "text-white" : "text-foreground";
  const btnClass = isHome && !scrolled 
    ? "border-white text-white hover:bg-white hover:text-ocean" 
    : "border-ocean text-ocean hover:bg-ocean hover:text-white";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b ${navClass}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/20 bg-white/10 backdrop-blur-sm">
            <Image
              src="/logo.jpg"
              alt="EcoShrimp Logo"
              width={40}
              height={40}
              className="object-cover w-full h-full"
            />
          </div>
          <span className={`font-bold text-lg md:text-xl transition-colors ${logoColor}`}>
            EcoShrimp
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={`text-sm font-semibold transition-colors ${textColor}`}>
            Beranda
          </Link>
          <Link href="/marketplace" className={`text-sm font-semibold transition-colors ${textColor}`}>
            Marketplace
          </Link>
          <Link href="/waste-exchange" className={`text-sm font-semibold transition-colors ${textColor}`}>
            Setor Limbah
          </Link>
          <Link href="/berita" className={`text-sm font-semibold transition-colors ${textColor}`}>
            Panduan & Edukasi
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/profil"
            className={`hidden md:flex items-center gap-2 px-6 py-2 rounded-full border-2 font-semibold text-sm transition-all ${btnClass}`}
          >
            <User size={16} />
            <span>Daftar / Masuk</span>
          </Link>
          <button className={`md:hidden p-2 transition-colors ${logoColor}`}>
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
