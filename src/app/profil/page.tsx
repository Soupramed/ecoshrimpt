"use client";

import {
  User,
  Award,
  Recycle,
  MapPin,
  Calendar,
  ChevronRight,
  Settings,
  LogOut,
  Bell,
  Shield,
  HelpCircle,
  ArrowLeft,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const historyData = [
  {
    id: 1,
    type: "Kulit Udang",
    weight: "5.2 kg",
    points: "+520",
    date: "28 Jun 2026",
    status: "Diverifikasi",
    statusColor: "#5A9987",
  },
  {
    id: 2,
    type: "Kepala Udang",
    weight: "3.1 kg",
    points: "+248",
    date: "25 Jun 2026",
    status: "Diverifikasi",
    statusColor: "#5A9987",
  },
  {
    id: 3,
    type: "Campuran",
    weight: "7.8 kg",
    points: "+546",
    date: "20 Jun 2026",
    status: "Diproses",
    statusColor: "#e6a817",
  },
  {
    id: 4,
    type: "Kulit Udang",
    weight: "2.5 kg",
    points: "+250",
    date: "15 Jun 2026",
    status: "Diverifikasi",
    statusColor: "#5A9987",
  },
];

const menuItems = [
  { icon: Bell, label: "Notifikasi", badge: 3 },
  { icon: Settings, label: "Pengaturan" },
  { icon: Shield, label: "Privasi & Keamanan" },
  { icon: HelpCircle, label: "Bantuan" },
];

export default function ProfilPage() {
  const totalPoints = 1564;
  const totalWeight = "18.6 kg";
  const totalSessions = 4;

  return (
    <div className="min-h-dvh">
      {/* ====== Profile Header ====== */}
      <div className="gradient-hero px-5 pt-12 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-10 -right-10 w-36 h-36 rounded-full opacity-10"
            style={{ background: "var(--seafoam-mint)" }}
          />
        </div>

        <div className="relative">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-white/70 text-sm mb-6 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Kembali
          </Link>

          <div className="flex items-center gap-4 mb-6">
            {/* Avatar */}
            <div
              className="w-18 h-18 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: "rgba(255,255,255,0.2)",
                width: "72px",
                height: "72px",
              }}
            >
              <User size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Ahmad Hanif</h1>
              <div className="flex items-center gap-1.5 text-white/70 text-xs mt-0.5">
                <MapPin size={12} />
                <span>Banda Aceh, Indonesia</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/70 text-xs mt-0.5">
                <Calendar size={12} />
                <span>Bergabung Juni 2026</span>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Green Points", value: totalPoints.toLocaleString(), icon: Award },
              { label: "Total Limbah", value: totalWeight, icon: Recycle },
              { label: "Setoran", value: totalSessions.toString(), icon: Calendar },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <Icon size={16} className="text-white/80 mx-auto mb-1" />
                  <div className="text-white font-bold text-sm">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-[10px]">{stat.label}</div>
                </div>
              );
            })}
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

      {/* ====== Riwayat Setoran ====== */}
      <section className="px-5 mt-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-foreground/70 uppercase tracking-wider">
            Riwayat Setoran
          </h3>
          <span className="text-xs text-ocean font-semibold cursor-pointer hover:underline">
            Lihat Semua
          </span>
        </div>

        <div className="space-y-2.5">
          {historyData.map((item) => (
            <div
              key={item.id}
              className="eco-card p-3.5 flex items-center gap-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "rgba(90, 153, 135, 0.1)" }}
              >
                <Recycle size={18} style={{ color: "var(--ocean-green)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold">{item.type}</div>
                <div className="text-xs text-foreground/50">
                  {item.weight} • {item.date}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm font-bold text-ocean">
                  {item.points}
                </div>
                <div
                  className="text-[10px] font-semibold"
                  style={{ color: item.statusColor }}
                >
                  {item.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== Menu ====== */}
      <section className="px-5 mt-7 mb-8">
        <h3 className="text-sm font-bold text-foreground/70 uppercase tracking-wider mb-3">
          Pengaturan
        </h3>

        <div className="eco-card overflow-hidden divide-y divide-foreground/5">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button
                key={i}
                className="w-full flex items-center gap-3 p-3.5 hover:bg-foreground/[0.02] transition-colors text-left"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(90, 153, 135, 0.08)" }}
                >
                  <Icon size={17} style={{ color: "var(--ocean-green)" }} />
                </div>
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {item.badge && (
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: "var(--orange-shrimp)" }}
                  >
                    {item.badge}
                  </span>
                )}
                <ChevronRight size={16} className="text-foreground/30" />
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <button
          className="w-full mt-3 eco-card p-3.5 flex items-center justify-center gap-2 text-sm font-semibold transition-all hover:bg-red-50"
          style={{ color: "#e53935" }}
        >
          <LogOut size={17} />
          Keluar
        </button>
      </section>
    </div>
  );
}
