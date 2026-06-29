"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Recycle, ArrowRight, ShieldCheck, Leaf, TrendingUp, Sparkles, ShoppingBag, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1504297050568-9de9fc206723?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1495107315229-689e49b809a7?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1920"
];

const marketplacePreview = [
  {
    name: "Kulit Udang Kering Premium",
    price: "Rp 15.000",
    unit: "/kg",
    rating: "4.8",
    gradient: "from-orange-100 to-orange-50",
    iconColor: "text-orange-500",
    tag: "Terlaris"
  },
  {
    name: "Tepung Kepala Udang",
    price: "Rp 22.000",
    unit: "/kg",
    rating: "4.9",
    gradient: "from-emerald-100 to-emerald-50",
    iconColor: "text-emerald-500",
  },
  {
    name: "Chitosan Cair Organik",
    price: "Rp 45.000",
    unit: "/botol",
    rating: "5.0",
    gradient: "from-blue-100 to-blue-50",
    iconColor: "text-blue-500",
  }
];

const features = [
  {
    title: "Sistem Transparan",
    description: "Lacak limbah Anda dari mulai disetor hingga diproses menjadi produk bernilai.",
    icon: ShieldCheck,
  },
  {
    title: "Ekonomi Sirkular",
    description: "Ubah limbah yang mencemari lingkungan menjadi penghasilan tambahan dan peluang bisnis.",
    icon: Recycle,
  },
  {
    title: "Dampak Ekologis",
    description: "Kurangi emisi karbon dan jaga kelestarian laut dari limbah industri tambak.",
    icon: Leaf,
  }
];

export default function LandingPage() {
  const [currentHeroImg, setCurrentHeroImg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImg((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentHeroImg((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentHeroImg((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center bg-gray-900 overflow-hidden">
        {/* Background Carousel */}
        {heroImages.map((src, idx) => (
          <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentHeroImg === idx ? 'opacity-100' : 'opacity-0'}`}>
            <Image
              src={src}
              alt="EcoShrimp Hero Background"
              fill
              className="object-cover"
              priority={idx === 0}
            />
          </div>
        ))}
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />

        {/* Navigation Arrows */}
        <button onClick={prevSlide} className="hidden md:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm items-center justify-center text-white hover:bg-white/20 transition-all">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="hidden md:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm items-center justify-center text-white hover:bg-white/20 transition-all">
          <ChevronRight size={24} />
        </button>

        {/* Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-5 md:px-20 pt-20 md:pt-0">
          <div className="max-w-3xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              Pilot Project Banda Aceh
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 font-serif">
              Marketplace Limbah <br/> Udang
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-2xl">
              Akses limbah udang siap pakai: kulit, kepala, hingga produk olahan chitosan. Ubah limbah menjadi nilai tambah.
            </p>

            {/* Statistics / Tags */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm flex items-center gap-2">
                Produk <span className="font-bold">100+</span>
              </div>
              <div className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm flex items-center gap-2">
                Petambak <span className="font-bold">50+</span>
              </div>
              <div className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm flex items-center gap-2">
                Daerah <span className="font-bold">Aceh</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/marketplace" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold transition-all shadow-lg">
                Jelajahi Marketplace <ArrowRight size={18} />
              </Link>
              <Link href="/waste-exchange" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/40 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold transition-all">
                Mulai Jual Limbah <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroImg(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${currentHeroImg === idx ? 'w-8 bg-green-400' : 'w-2 bg-white/50 hover:bg-white/80'}`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16 pt-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Gerakan Akuakultur Sirkular
            </h2>
            <p className="text-lg text-gray-600">
              Kolaborasi petambak, nelayan, komunitas, dan industri membangun ekosistem hijau bernilai ekonomi di Aceh.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-ocean/10 rounded-2xl flex items-center justify-center text-ocean mb-6">
                  <feat.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feat.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketplace Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Marketplace Limbah
              </h2>
              <p className="text-lg text-foreground/60">
                Jelajahi marketplace untuk jual-beli limbah udang dengan sistem verifikasi kualitas dan transaksi yang transparan.
              </p>
            </div>
            <Link href="/marketplace" className="inline-flex items-center gap-2 text-ocean font-bold hover:underline whitespace-nowrap">
              Lihat Semua Produk <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {marketplacePreview.map((item, i) => (
              <div key={i} className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className={`relative h-48 sm:h-56 bg-gradient-to-br ${item.gradient} overflow-hidden flex items-center justify-center shrink-0`}>
                  <Recycle size={64} className={`${item.iconColor} opacity-50 group-hover:scale-110 transition-transform duration-500`} />
                  {item.tag && (
                    <div className="absolute top-4 left-4 bg-shrimp text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      {item.tag}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 text-orange-400 mb-2">
                    <span>★</span>
                    <span className="text-sm font-bold text-foreground/70">{item.rating}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-4">{item.name}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <span className="text-xl font-black text-ocean">{item.price}</span>
                      <span className="text-sm text-foreground/50">{item.unit}</span>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-ocean hover:bg-ocean hover:text-white transition-colors border border-gray-200 hover:border-ocean">
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Edukasi Preview */}
      <section className="py-20 bg-ocean text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Panduan Olahan Limbah
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
              Pelajari cara mengolah limbah udang menjadi produk bernilai tinggi seperti pakan ternak organik, pupuk cair, dan ekstrak chitosan dengan panduan lengkap dari para ahli.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0"><ShieldCheck size={14} /></div>
                <span>Artikel teknis komprehensif</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0"><ShieldCheck size={14} /></div>
                <span>Tutorial pengolahan mandiri</span>
              </li>
            </ul>
            <Link href="/berita" className="inline-flex items-center gap-2 bg-white text-ocean px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors shadow-lg">
              Lihat Panduan <BookOpen size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl">
                <Leaf size={32} className="mb-4 text-shrimp-light" />
                <h4 className="font-bold mb-2">Pakan Ternak</h4>
                <p className="text-sm text-white/70">Tinggi kalsium dan protein kasar</p>
              </div>
              <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl">
                <TrendingUp size={32} className="mb-4 text-shrimp-light" />
                <h4 className="font-bold mb-2">Ekonomi</h4>
                <p className="text-sm text-white/70">Potensi untung hingga 300%</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl">
                <Recycle size={32} className="mb-4 text-shrimp-light" />
                <h4 className="font-bold mb-2">Biogas</h4>
                <p className="text-sm text-white/70">Energi alternatif dari limbah cair</p>
              </div>
              <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl">
                <Sparkles size={32} className="mb-4 text-shrimp-light" />
                <h4 className="font-bold mb-2">Chitosan</h4>
                <p className="text-sm text-white/70">Bahan bernilai untuk medis & industri</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
