"use client";

import { ArrowLeft, ChevronRight, Leaf, Share2, Bookmark } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ArticleDetailPage() {
  return (
    <div className="min-h-dvh bg-background pb-20">
      {/* ====== Header ====== */}
      <div className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-[var(--ocean-green)]/10 px-5 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[var(--ocean-green)]/10 text-[var(--ocean-green)] hover:bg-[var(--seafoam-mint)] transition-colors shadow-sm"
        >
          <ArrowLeft size={20} />
        </Link>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[var(--ocean-green)]/10 text-[var(--ocean-green)] hover:bg-[var(--seafoam-mint)] transition-colors shadow-sm">
            <Bookmark size={18} />
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center bg-white border border-[var(--ocean-green)]/10 text-[var(--ocean-green)] hover:bg-[var(--seafoam-mint)] transition-colors shadow-sm">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* ====== Hero Image ====== */}
      <div className="relative w-full h-[300px] md:h-[450px]">
        <Image
          src="https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=800&h=600"
          alt="Nelayan Tambak Udang"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 right-5">
          <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold bg-[var(--orange-shrimp)] text-white mb-2 shadow-md">
            Edukasi
          </span>
          <h1 className="text-2xl font-bold text-white leading-tight drop-shadow-md">
            Potensi Ekonomi dari Limbah Cangkang Udang
          </h1>
        </div>
      </div>

      {/* ====== Content Body ====== */}
      <div className="px-5 py-6 md:py-12 max-w-3xl mx-auto">
        {/* Intro Text */}
        <p className="text-foreground/80 text-sm leading-relaxed mb-6 font-medium">
          Limbah udang yang selama ini dianggap sebagai sampah, ternyata memiliki potensi nilai ekonomi yang sangat tinggi jika dikelola dengan benar. Di Banda Aceh, inisiatif ini mulai memberdayakan komunitas nelayan lokal.
        </p>

        {/* Image 2 (Feed/Grains) */}
        <div className="relative w-full h-[200px] rounded-2xl overflow-hidden mb-6 shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800&h=400"
            alt="Pakan Udang"
            fill
            className="object-cover"
          />
        </div>

        <p className="text-foreground/80 text-sm leading-relaxed mb-8">
          Proses daur ulang mengubah cangkang udang menjadi kitin dan kitosan. Kitosan memiliki aplikasi luas di berbagai industri, mulai dari pertanian sebagai pupuk organik, hingga industri makanan dan farmasi.
        </p>

        {/* Green Informational Card */}
        <div className="rounded-2xl p-5 mb-8 shadow-lg relative overflow-hidden" style={{ background: "var(--ocean-green-dark)" }}>
          {/* Decorative SVG */}
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-[var(--ocean-green)] rounded-full opacity-50 blur-2xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-[var(--seafoam-mint)] mb-2">
              <Leaf size={18} />
              <h3 className="font-bold text-sm uppercase tracking-wider">Fakta Menarik</h3>
            </div>
            <p className="text-white text-base font-semibold leading-snug mb-4">
              Setiap 10 kg limbah udang yang Anda setor dapat diolah menjadi 1 kg kitosan murni bermutu tinggi.
            </p>
            <button className="text-xs font-bold text-white bg-[var(--orange-shrimp)] px-4 py-2 rounded-full inline-flex items-center gap-1 shadow-md hover:scale-105 transition-transform">
              Mulai Setor <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Image 3 (Truck) */}
        <div className="relative w-full h-[200px] rounded-2xl overflow-hidden mb-6 shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800&h=400"
            alt="Truk Logistik"
            fill
            className="object-cover"
          />
        </div>

        <h2 className="text-lg font-bold text-foreground mb-3">Sistem Logistik Cerdas</h2>
        <p className="text-foreground/80 text-sm leading-relaxed mb-8">
          EcoShrimp menggunakan sistem penjemputan cerdas. Truk kami akan otomatis mengatur rute terdekat untuk menjemput limbah dari nelayan yang sudah mencapai batas minimal penukaran.
        </p>

        {/* Product Callout */}
        <div className="bg-white border border-[var(--ocean-green)]/15 rounded-2xl p-4 mb-8 flex gap-4 items-center shadow-md">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
            <Image
              src="https://images.unsplash.com/photo-1592982537447-6f296dbed0f4?auto=format&fit=crop&q=80&w=200&h=200"
              alt="Pupuk Chitosan"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="text-[10px] font-bold text-[var(--ocean-green)] uppercase tracking-wider mb-1">PRODUK HASIL DAUR ULANG</div>
            <h4 className="font-bold text-foreground text-sm mb-1">Pupuk Organik Chitosan</h4>
            <Link href="/marketplace" className="text-xs font-semibold text-[var(--orange-shrimp)] flex items-center gap-1 hover:underline">
              Lihat di Marketplace <ChevronRight size={12} />
            </Link>
          </div>
        </div>

        {/* Image 4 (Pond) */}
        <div className="relative w-full h-[200px] rounded-2xl overflow-hidden mb-6 shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1544498308-3cb7217dc3e1?auto=format&fit=crop&q=80&w=800&h=400"
            alt="Tambak Udang"
            fill
            className="object-cover"
          />
        </div>

        <p className="text-foreground/80 text-sm leading-relaxed mb-8">
          Siklus ini berputar kembali ke ekosistem tambak. Produk yang dihasilkan membantu menyehatkan lingkungan tambak udang, menciptakan sirkular ekonomi yang berkelanjutan di pesisir Aceh.
        </p>

        {/* Bottom Call to Action Card */}
        <div className="rounded-2xl p-6 shadow-xl relative overflow-hidden text-center" style={{ background: "linear-gradient(135deg, var(--ocean-green), var(--ocean-green-dark))" }}>
          <h3 className="font-bold text-white text-lg mb-2">Mari Berkontribusi!</h3>
          <p className="text-white/80 text-xs mb-5 px-4">
            Ubah limbah tambak Anda menjadi poin bernilai ekonomis sekarang juga.
          </p>
          <Link href="/waste-exchange" className="bg-[var(--orange-shrimp)] text-white font-bold text-sm py-3 px-8 rounded-full inline-block shadow-[0_4px_15px_rgba(232,93,54,0.4)] hover:scale-105 transition-transform">
            Setor Limbah
          </Link>
        </div>

      </div>
    </div>
  );
}
