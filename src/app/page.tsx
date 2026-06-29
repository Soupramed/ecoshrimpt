"use client";

import Image from "next/image";
import {
  Leaf,
  MapPin,
  ArrowRight,
  Recycle,
  TrendingUp,
  Fish,
  Droplets,
  Award,
} from "lucide-react";
import Link from "next/link";

// ============ Data Statis (akan diganti dari DB nanti) ============
const stats = [
  {
    icon: Recycle,
    value: "2.4 Ton",
    label: "Limbah Terkumpul",
    color: "#5A9987",
    bgColor: "rgba(90, 153, 135, 0.1)",
  },
  {
    icon: Fish,
    value: "156",
    label: "Kontributor Aktif",
    color: "#F75E28",
    bgColor: "rgba(247, 94, 40, 0.1)",
  },
  {
    icon: Droplets,
    value: "89%",
    label: "Tingkat Daur Ulang",
    color: "#2d8cf0",
    bgColor: "rgba(45, 140, 240, 0.1)",
  },
  {
    icon: Award,
    value: "12.500",
    label: "Green Points",
    color: "#e6a817",
    bgColor: "rgba(230, 168, 23, 0.1)",
  },
];

const quickActions = [
  {
    href: "/waste-exchange",
    icon: Recycle,
    title: "Setor Limbah",
    desc: "Tukar limbah udang jadi poin",
    gradient: "linear-gradient(135deg, #5A9987, #3d7566)",
  },
  {
    href: "/berita",
    icon: TrendingUp,
    title: "Berita & Edukasi",
    desc: "Tips pengelolaan limbah",
    gradient: "linear-gradient(135deg, #F75E28, #ff8a5c)",
  },
];

const recentActivities = [
  {
    user: "Ahmad F.",
    type: "Kulit Udang",
    weight: "5.2 kg",
    points: "+520",
    time: "2 jam lalu",
  },
  {
    user: "Siti R.",
    type: "Kepala Udang",
    weight: "3.8 kg",
    points: "+380",
    time: "5 jam lalu",
  },
  {
    user: "Budi S.",
    type: "Kulit Udang",
    weight: "7.1 kg",
    points: "+710",
    time: "1 hari lalu",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      {/* ====== Hero Section ====== */}
      <section className="gradient-hero relative overflow-hidden">
        {/* Decorative bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
            style={{ background: "var(--seafoam-mint)" }}
          />
          <div
            className="absolute bottom-10 -left-10 w-32 h-32 rounded-full opacity-8"
            style={{ background: "var(--orange-shrimp)" }}
          />
          <div
            className="absolute top-1/2 right-1/4 w-20 h-20 rounded-full opacity-5 animate-float"
            style={{ background: "#ffffff" }}
          />
        </div>

        <div className="relative px-5 pt-12 pb-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-white/20 p-0.5">
                <Image
                  src="/logo.jpg"
                  alt="EcoShrimp Logo"
                  width={44}
                  height={44}
                  className="rounded-full object-cover"
                  priority
                />
              </div>
              <div>
                <h1 className="text-white text-lg font-bold tracking-tight">
                  EcoShrimp
                </h1>
                <div className="flex items-center gap-1 text-white/70 text-xs">
                  <MapPin size={11} />
                  <span>Banda Aceh, Indonesia</span>
                </div>
              </div>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(204, 253, 237, 0.2)",
                color: "var(--seafoam-mint)",
              }}
            >
              <Leaf size={13} />
              <span>Pilot Project</span>
            </div>
          </div>

          {/* Welcome Card */}
          <div
            className="rounded-2xl p-5 mb-2"
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <h2 className="text-white text-xl font-bold mb-1.5">
              Selamat Datang! 👋
            </h2>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Mulai kontribusi Anda dalam pengelolaan limbah udang berkelanjutan
              di Banda Aceh.
            </p>
            <Link href="/waste-exchange" className="btn-shrimp inline-flex items-center gap-2 text-sm">
              <Recycle size={16} />
              Setor Limbah Sekarang
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Wave divider */}
        <svg
          className="w-full -mb-px"
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ height: "40px" }}
        >
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
            fill="var(--background)"
          />
        </svg>
      </section>

      {/* ====== Stats Grid ====== */}
      <section className="px-5 -mt-2">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="eco-card p-4 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-2.5"
                  style={{ background: stat.bgColor }}
                >
                  <Icon size={18} style={{ color: stat.color }} />
                </div>
                <div
                  className="text-xl font-bold mb-0.5"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-foreground/50 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====== Quick Actions ====== */}
      <section className="px-5 mt-7">
        <h3 className="text-sm font-bold text-foreground/70 uppercase tracking-wider mb-3">
          Aksi Cepat
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, i) => {
            const Icon = action.icon;
            return (
              <Link
                key={i}
                href={action.href}
                className="rounded-2xl p-4 text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: action.gradient }}
              >
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                  <Icon size={20} />
                </div>
                <div className="font-bold text-sm mb-0.5">{action.title}</div>
                <div className="text-[11px] text-white/70">{action.desc}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ====== Recent Activity ====== */}
      <section className="px-5 mt-7 mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-foreground/70 uppercase tracking-wider">
            Aktivitas Terbaru
          </h3>
          <span className="text-xs text-ocean font-semibold cursor-pointer hover:underline">
            Lihat Semua
          </span>
        </div>
        <div className="space-y-2.5">
          {recentActivities.map((activity, i) => (
            <div
              key={i}
              className="eco-card flex items-center p-3.5 gap-3 animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ background: "rgba(90, 153, 135, 0.1)" }}
              >
                <Fish size={18} style={{ color: "var(--ocean-green)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">
                  {activity.user}
                </div>
                <div className="text-xs text-foreground/50">
                  {activity.type} • {activity.weight}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-bold text-ocean">
                  {activity.points}
                </div>
                <div className="text-[10px] text-foreground/40">
                  {activity.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
