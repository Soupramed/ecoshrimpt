"use client";

import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  Leaf,
  Newspaper,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const categories = ["Semua", "Edukasi", "Program", "Komunitas", "Tips"];

const newsData = [
  {
    id: 1,
    title: "Chitin dari Limbah Udang: Potensi Besar untuk Industri",
    excerpt:
      "Chitin yang diekstrak dari kulit udang dapat digunakan dalam industri farmasi, kosmetik, dan pertanian. Pelajari bagaimana limbah bisa jadi emas.",
    category: "Edukasi",
    date: "28 Jun 2026",
    readTime: "5 menit",
    featured: true,
    color: "#5A9987",
  },
  {
    id: 2,
    title: "Program Setoran Limbah Memasuki Fase 2 di Banda Aceh",
    excerpt:
      "Setelah sukses di fase pertama, program waste exchange EcoShrimp diperluas ke 5 kecamatan baru di Banda Aceh.",
    category: "Program",
    date: "25 Jun 2026",
    readTime: "3 menit",
    featured: false,
    color: "#F75E28",
  },
  {
    id: 3,
    title: "Komunitas Nelayan Lampulo Raih 10.000 Green Points",
    excerpt:
      "Kelompok nelayan di Gampong Lampulo menjadi kontributor terbesar dalam pengumpulan limbah udang bulan ini.",
    category: "Komunitas",
    date: "22 Jun 2026",
    readTime: "4 menit",
    featured: false,
    color: "#2d8cf0",
  },
  {
    id: 4,
    title: "5 Tips Menyimpan Limbah Udang Agar Tetap Berkualitas",
    excerpt:
      "Kualitas limbah menentukan jumlah poin yang didapat. Berikut cara tepat menyimpan limbah sebelum disetor.",
    category: "Tips",
    date: "18 Jun 2026",
    readTime: "3 menit",
    featured: false,
    color: "#e6a817",
  },
  {
    id: 5,
    title: "Studi: Chitosan Efektif sebagai Pengawet Alami Makanan",
    excerpt:
      "Penelitian terbaru dari Universitas Syiah Kuala menunjukkan chitosan dari limbah udang dapat menggantikan pengawet sintetis.",
    category: "Edukasi",
    date: "15 Jun 2026",
    readTime: "6 menit",
    featured: false,
    color: "#5A9987",
  },
  {
    id: 6,
    title: "Kolaborasi EcoShrimp dengan Dinas Kelautan Aceh",
    excerpt:
      "MoU ditandatangani untuk memperluas jangkauan program daur ulang limbah udang ke seluruh pesisir Aceh.",
    category: "Program",
    date: "10 Jun 2026",
    readTime: "4 menit",
    featured: false,
    color: "#F75E28",
  },
];

export default function BeritaPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filtered =
    activeCategory === "Semua"
      ? newsData
      : newsData.filter((n) => n.category === activeCategory);

  const featured = newsData.find((n) => n.featured);
  const rest = filtered.filter((n) => !n.featured || activeCategory !== "Semua");

  return (
    <div className="min-h-dvh">
      {/* ====== Header ====== */}
      <div className="gradient-hero px-5 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-10"
            style={{ background: "var(--seafoam-mint)" }}
          />
        </div>
        <div className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-white/70 text-sm mb-4 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Kembali
          </Link>
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(255, 255, 255, 0.15)" }}
            >
              <Newspaper size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Berita & Edukasi</h1>
              <p className="text-white/70 text-xs">
                Informasi terbaru seputar pengelolaan limbah udang
              </p>
            </div>
          </div>
        </div>

        {/* Wave */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ height: "30px" }}
        >
          <path
            d="M0 30C360 60 720 0 1080 30C1260 45 1380 20 1440 30V60H0V30Z"
            fill="var(--background)"
          />
        </svg>
      </div>

      {/* ====== Category Filter ====== */}
      <div className="px-5 -mt-1 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300"
              style={{
                background:
                  activeCategory === cat
                    ? "var(--ocean-green)"
                    : "rgba(90, 153, 135, 0.08)",
                color: activeCategory === cat ? "#fff" : "var(--ocean-green)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ====== Featured Article ====== */}
      {activeCategory === "Semua" && featured && (
        <section className="px-5 mb-5">
          <div
            className="rounded-2xl overflow-hidden relative"
            style={{
              background: `linear-gradient(160deg, ${featured.color}, ${featured.color}dd)`,
            }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full opacity-15"
                style={{ background: "#fff" }}
              />
              <div
                className="absolute top-4 -left-4 w-16 h-16 rounded-full opacity-10"
                style={{ background: "#fff" }}
              />
            </div>

            <div className="relative p-5">
              <div className="flex items-center gap-1.5 mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white">
                  ⭐ Sorotan
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 text-white/90">
                  {featured.category}
                </span>
              </div>
              <h2 className="text-white text-lg font-bold leading-snug mb-2">
                {featured.title}
              </h2>
              <p className="text-white/80 text-xs leading-relaxed mb-4">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-white/60 text-[10px]">
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    {featured.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} />
                    {featured.readTime}
                  </span>
                </div>
                <span className="flex items-center gap-1 text-white text-xs font-semibold">
                  Baca
                  <ChevronRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====== News List ====== */}
      <section className="px-5 mb-8">
        <h3 className="text-sm font-bold text-foreground/70 uppercase tracking-wider mb-3">
          {activeCategory === "Semua" ? "Artikel Lainnya" : activeCategory}
        </h3>

        <div className="space-y-2.5">
          {(activeCategory === "Semua" ? rest.filter((n) => !n.featured) : rest).map(
            (article) => (
              <div
                key={article.id}
                className="eco-card p-4 flex gap-3.5 cursor-pointer group"
              >
                {/* Color Indicator */}
                <div className="shrink-0 flex flex-col items-center gap-1">
                  <div
                    className="w-2 h-2 rounded-full mt-1"
                    style={{ background: article.color }}
                  />
                  <div
                    className="w-0.5 flex-1 rounded-full"
                    style={{ background: `${article.color}30` }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: `${article.color}12`,
                        color: article.color,
                      }}
                    >
                      {article.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold leading-snug mb-1 group-hover:text-ocean transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-xs text-foreground/50 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-foreground/40 text-[10px]">
                    <span className="flex items-center gap-1">
                      <Calendar size={10} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={10} />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <Newspaper
              size={40}
              className="mx-auto mb-3"
              style={{ color: "rgba(90, 153, 135, 0.3)" }}
            />
            <p className="text-sm text-foreground/40">
              Belum ada artikel dalam kategori ini
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
