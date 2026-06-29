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
      <div className="px-5 pt-12 pb-6 relative overflow-hidden bg-background">

        <div className="relative pt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[var(--ocean-green)] text-sm mb-4 font-semibold hover:opacity-80 transition-opacity"
          >
            <ArrowLeft size={16} />
            Kembali
          </Link>

          <div className="flex items-center gap-4 mb-6 px-1">
            {/* Avatar */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 border-2 border-[var(--ocean-green)]"
              style={{
                background: "var(--seafoam-mint)",
              }}
            >
              <User size={24} className="text-[var(--ocean-green-dark)]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Ahmad Hanif</h1>
              <div className="flex items-center gap-1.5 text-foreground/60 text-xs mt-0.5 font-medium">
                <MapPin size={12} />
                <span>Banda Aceh, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Large Points Card */}
          <div 
            className="rounded-2xl p-6 relative overflow-hidden shadow-xl"
            style={{
              background: "linear-gradient(135deg, var(--ocean-green-dark), var(--ocean-green))",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {/* Background Pattern */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="rgba(255,255,255,0.5)" />
                <path d="M20 100 C 40 50 70 50 100 100 Z" fill="rgba(255,255,255,0.3)" />
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-white/80 text-sm font-medium mb-1">
                <Award size={16} />
                Total Green Points
              </div>
              <div className="text-white text-5xl font-extrabold tracking-tight mb-6">
                1.250
              </div>
              
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-white/60 text-[10px] uppercase tracking-wider font-bold mb-1">Total Limbah</div>
                  <div className="text-white font-semibold flex items-center gap-1.5">
                    <Recycle size={14} />
                    {totalWeight}
                  </div>
                </div>
                <div>
                  <div className="text-white/60 text-[10px] uppercase tracking-wider font-bold mb-1">Total Setoran</div>
                  <div className="text-white font-semibold flex items-center gap-1.5">
                    <Calendar size={14} />
                    {totalSessions} Sesi
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
