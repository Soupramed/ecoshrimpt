"use client";

import { useState } from "react";
import {
  Recycle,
  MapPin,
  Scale,
  ChevronDown,
  CheckCircle2,
  ArrowLeft,
  Navigation,
  Info,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const wasteTypes = [
  {
    id: "kulit",
    label: "Kulit Udang",
    desc: "Cangkang/kulit luar udang",
    pointsPerKg: 100,
    color: "#F75E28",
  },
  {
    id: "kepala",
    label: "Kepala Udang",
    desc: "Bagian kepala termasuk tonjolan",
    pointsPerKg: 80,
    color: "#5A9987",
  },
  {
    id: "ekor",
    label: "Ekor Udang",
    desc: "Bagian ekor/kipas udang",
    pointsPerKg: 60,
    color: "#2d8cf0",
  },
  {
    id: "campuran",
    label: "Campuran",
    desc: "Kombinasi berbagai bagian",
    pointsPerKg: 70,
    color: "#e6a817",
  },
];

export default function WasteExchangePage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [weight, setWeight] = useState("");
  const [notes, setNotes] = useState("");
  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedWaste = wasteTypes.find((w) => w.id === selectedType);
  const estimatedPoints = selectedWaste
    ? Math.round(parseFloat(weight || "0") * selectedWaste.pointsPerKg)
    : 0;

  function getLocation() {
    setLocLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
          setLocLoading(false);
        },
        () => {
          // Fallback: Banda Aceh coordinates
          setLocation({ lat: 5.5483, lng: 95.3238 });
          setLocLoading(false);
        },
        { timeout: 10000 }
      );
    } else {
      setLocation({ lat: 5.5483, lng: 95.3238 });
      setLocLoading(false);
    }
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function resetForm() {
    setStep(1);
    setSelectedType("");
    setWeight("");
    setNotes("");
    setLocation(null);
    setSubmitted(false);
  }

  // ====== Success Screen ======
  if (submitted) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-5">
        <div className="text-center animate-fade-in-up">
          <div
            className="w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 animate-pulse-glow"
            style={{ background: "rgba(90, 153, 135, 0.15)" }}
          >
            <CheckCircle2 size={48} style={{ color: "var(--ocean-green)" }} />
          </div>
          <h2 className="text-2xl font-bold mb-2 text-foreground">
            Setoran Berhasil! 🎉
          </h2>
          <p className="text-foreground/60 text-sm mb-2 max-w-xs mx-auto">
            Limbah {selectedWaste?.label} seberat <strong>{weight} kg</strong>{" "}
            telah dicatat.
          </p>
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-lg mb-8"
            style={{
              background: "rgba(90, 153, 135, 0.1)",
              color: "var(--ocean-green)",
            }}
          >
            +{estimatedPoints} Green Points
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={resetForm} className="btn-primary text-sm">
              Setor Lagi
            </button>
            <Link
              href="/"
              className="btn-primary text-sm"
              style={{
                background: "rgba(90, 153, 135, 0.1)",
                color: "var(--ocean-green)",
                boxShadow: "none",
              }}
            >
              Ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      {/* ====== Header ====== */}
      <div className="gradient-hero px-5 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-10"
            style={{ background: "var(--orange-shrimp)" }}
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
              <Recycle size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Waste Exchange</h1>
              <p className="text-white/70 text-xs">
                Tukar limbah udang menjadi Green Points
              </p>
            </div>
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex gap-2 mt-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="h-1 flex-1 rounded-full transition-all duration-500"
              style={{
                background:
                  s <= step ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
      </div>

      <div className="px-5 -mt-2">
        {/* ====== Step 1: Pilih Jenis Limbah ====== */}
        {step === 1 && (
          <div className="animate-fade-in-up">
            <h3 className="text-base font-bold mb-1 mt-5">
              Pilih Jenis Limbah
            </h3>
            <p className="text-xs text-foreground/50 mb-4">
              Pilih jenis limbah udang yang ingin Anda setorkan
            </p>

            <div className="space-y-2.5">
              {wasteTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className="w-full eco-card p-4 flex items-center gap-4 text-left transition-all duration-300"
                  style={{
                    borderColor:
                      selectedType === type.id
                        ? type.color
                        : "var(--card-border)",
                    borderWidth: selectedType === type.id ? "2px" : "1px",
                    background:
                      selectedType === type.id
                        ? `${type.color}08`
                        : "var(--card-bg)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${type.color}15` }}
                  >
                    <Recycle size={20} style={{ color: type.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{type.label}</div>
                    <div className="text-xs text-foreground/50">{type.desc}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold" style={{ color: type.color }}>
                      {type.pointsPerKg}
                    </div>
                    <div className="text-[10px] text-foreground/40">poin/kg</div>
                  </div>
                </button>
              ))}
            </div>

            <button
              disabled={!selectedType}
              onClick={() => setStep(2)}
              className="btn-primary w-full mt-6 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Lanjutkan
            </button>
          </div>
        )}

        {/* ====== Step 2: Berat & Lokasi ====== */}
        {step === 2 && (
          <div className="animate-fade-in-up">
            <h3 className="text-base font-bold mb-1 mt-5">Detail Setoran</h3>
            <p className="text-xs text-foreground/50 mb-4">
              Masukkan berat limbah dan lokasi pengambilan
            </p>

            {/* Weight Input */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 flex items-center gap-1.5">
                <Scale size={13} />
                Berat Limbah (kg)
              </label>
              <input
                type="number"
                placeholder="Contoh: 5.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="eco-input"
                min="0.1"
                step="0.1"
              />
              {weight && selectedWaste && (
                <div
                  className="mt-2 px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                  style={{
                    background: "rgba(90, 153, 135, 0.1)",
                    color: "var(--ocean-green)",
                  }}
                >
                  <Info size={13} />
                  Estimasi: +{estimatedPoints} Green Points
                </div>
              )}
            </div>

            {/* Location */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 flex items-center gap-1.5">
                <MapPin size={13} />
                Lokasi Pengambilan
              </label>
              {location ? (
                <div className="eco-card p-3 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(90, 153, 135, 0.1)" }}
                  >
                    <Navigation
                      size={18}
                      style={{ color: "var(--ocean-green)" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold">Lokasi Terdeteksi</div>
                    <div className="text-xs text-foreground/50 truncate">
                      {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                    </div>
                  </div>
                  <CheckCircle2
                    size={20}
                    style={{ color: "var(--ocean-green)" }}
                  />
                </div>
              ) : (
                <button
                  onClick={getLocation}
                  disabled={locLoading}
                  className="w-full eco-card p-3.5 flex items-center justify-center gap-2 text-sm font-semibold transition-all hover:border-ocean"
                  style={{ color: "var(--ocean-green)" }}
                >
                  {locLoading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <MapPin size={18} />
                  )}
                  {locLoading ? "Mendeteksi lokasi..." : "Deteksi Lokasi Saya"}
                </button>
              )}
            </div>

            {/* Notes */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-foreground/60 mb-1.5 block">
                Catatan (opsional)
              </label>
              <textarea
                placeholder="Tambahkan catatan jika perlu..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="eco-input resize-none"
                rows={3}
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(1)}
                className="btn-primary flex-1"
                style={{
                  background: "rgba(90, 153, 135, 0.1)",
                  color: "var(--ocean-green)",
                  boxShadow: "none",
                }}
              >
                Kembali
              </button>
              <button
                disabled={!weight || parseFloat(weight) <= 0 || !location}
                onClick={() => setStep(3)}
                className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Lanjutkan
              </button>
            </div>
          </div>
        )}

        {/* ====== Step 3: Konfirmasi ====== */}
        {step === 3 && (
          <div className="animate-fade-in-up">
            <h3 className="text-base font-bold mb-1 mt-5">
              Konfirmasi Setoran
            </h3>
            <p className="text-xs text-foreground/50 mb-4">
              Periksa kembali detail setoran Anda
            </p>

            <div className="eco-card p-5 space-y-4">
              {/* Type */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground/50">Jenis Limbah</span>
                <span className="text-sm font-semibold">
                  {selectedWaste?.label}
                </span>
              </div>
              <hr className="border-foreground/5" />

              {/* Weight */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground/50">Berat</span>
                <span className="text-sm font-semibold">{weight} kg</span>
              </div>
              <hr className="border-foreground/5" />

              {/* Location */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground/50">Lokasi</span>
                <span className="text-xs font-semibold">
                  {location
                    ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`
                    : "-"}
                </span>
              </div>
              <hr className="border-foreground/5" />

              {/* Notes */}
              {notes && (
                <>
                  <div className="flex items-start justify-between">
                    <span className="text-xs text-foreground/50">Catatan</span>
                    <span className="text-xs font-medium text-right max-w-[60%]">
                      {notes}
                    </span>
                  </div>
                  <hr className="border-foreground/5" />
                </>
              )}

              {/* Points */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-foreground/50">
                  Estimasi Green Points
                </span>
                <span
                  className="text-lg font-bold"
                  style={{ color: "var(--ocean-green)" }}
                >
                  +{estimatedPoints}
                </span>
              </div>
            </div>

            <div className="flex gap-3 mt-6 mb-8">
              <button
                onClick={() => setStep(2)}
                className="btn-primary flex-1"
                style={{
                  background: "rgba(90, 153, 135, 0.1)",
                  color: "var(--ocean-green)",
                  boxShadow: "none",
                }}
              >
                Ubah
              </button>
              <button onClick={handleSubmit} className="btn-shrimp flex-1">
                Konfirmasi Setoran
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
