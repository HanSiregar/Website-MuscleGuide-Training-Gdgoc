/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Users, Flame, LayoutList, Trophy, ChevronRight, Sparkles, Activity } from "lucide-react";

interface HeroProps {
  onStartPlanning: () => void;
  onExploreMuscles: () => void;
  onSelectMuscle: (id: string) => void;
}

export default function Hero({ onStartPlanning, onExploreMuscles, onSelectMuscle }: HeroProps) {
  const stats = [
    {
      id: "users",
      label: "Pengguna Aktif",
      value: "1,000+",
      icon: Users,
      color: "from-blue-500 to-indigo-500"
    },
    {
      id: "exercises",
      label: "Latihan Terbimbing",
      value: "200+",
      icon: Flame,
      color: "from-orange-500 to-red-500"
    },
    {
      id: "categories",
      label: "Kategori Anatomi",
      value: "7 Otot Utama",
      icon: LayoutList,
      color: "from-emerald-500 to-teal-500"
    },
    {
      id: "satisfaction",
      label: "Tingkat Kepuasan",
      value: "95% Sukses",
      icon: Trophy,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const musclesOverview = [
    { id: "bicep", name: "Bicep", desc: "Lengan Atas Depan", parts: "Short & Long Head" },
    { id: "tricep", name: "Tricep", desc: "Lengan Atas Belakang", parts: "Lateral & Long Head" },
    { id: "dada", name: "Dada", desc: "Dada Atas & Tengah", parts: "Pectoralis Major" },
    { id: "bahu", name: "Bahu", desc: "Bahu Samping & Depan", parts: "Deltoids" },
    { id: "punggung", name: "Punggung", desc: "Sayap & Tengah", parts: "Lats & Rhomboids" },
    { id: "abs", name: "Abs", desc: "Otot Perut Sixpack", parts: "Rectus Abdominis" },
    { id: "kaki", name: "Kaki", desc: "Paha & Bokong", parts: "Quads & Hamstrings" },
  ];

  return (
    <div className="space-y-16 py-4 animate-fadeIn relative z-10">
      {/* Hero Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center space-x-2 glass-blue-widget px-3 .5 py-1.5 rounded-full text-blue-400 text-xs font-semibold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generasi Baru Cerdas Asisten Fitness</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-glass-gradient">
            Bangun Tubuh Idealmu dengan Program yang Tepat
          </h1>

          <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
            Dapatkan rekomendasi latihan harian terpersonalisasi, panduan lengkap biomekanika otot, kalkulator nutrisi cerdas, dan visualisasi progres angkatan beban lengkap.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onStartPlanning}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-base flex items-center gap-2 shadow-lg shadow-blue-900/40 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              Mulai Sekarang
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={onExploreMuscles}
              className="px-6 py-3.5 bg-[#334155]/50 border border-[#475569] hover:bg-[#334155]/85 hover:border-[#475569]/80 backdrop-blur-sm text-slate-100 rounded-xl font-semibold text-base hover:scale-[1.02] transition-all duration-300 cursor-pointer"
            >
              Jelajahi Otot
            </button>
          </div>
        </div>

        {/* Right Styled SVG Illustration */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full"></div>
          
          <div className="relative glass-card p-6 rounded-3xl w-full max-w-md shadow-2xl">
            {/* Interactive Gym Illustration / Dummy Bodybuilder Vector with illuminated muscle regions */}
            <div className="flex items-center justify-between mb-4 border-b border-[#334155]/60 pb-3">
              <span className="text-xs font-bold font-mono text-slate-400 flex items-center gap-1.5 uppercase">
                <Activity className="w-3.5 h-3.5 text-blue-500" />
                Anatomi Biomekanika
              </span>
              <span className="text-xs font-bold font-mono text-emerald-400 glass-emerald-widget px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>

            <div className="h-72 w-full flex items-center justify-center p-2 relative bg-[#0F172A]/40 rounded-xl border border-[#334155] overflow-hidden">
              {/* Gym Aesthetic Vector Line Drawing depicting a lifter */}
              <svg viewBox="0 0 200 200" className="w-full h-full text-slate-700" fill="none" stroke="currentColor" strokeWidth="2.5">
                {/* Dumbbell Left */}
                <path d="M 40 40 L 70 40 M 55 25 L 55 55" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                {/* Dumbbell Right */}
                <path d="M 130 40 L 160 40 M 145 25 L 145 55" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                {/* Barbell Bar */}
                <path d="M 55 40 L 145 40" stroke="#1d4ed8" strokeWidth="3" />
                
                {/* Head */}
                <circle cx="100" cy="70" r="16" stroke="#ffffff" strokeWidth="2.5" />
                
                {/* Core and Arms */}
                <path d="M 84 70 L 55 40" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                <path d="M 116 70 L 145 40" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                
                {/* Torso & Chest */}
                <path d="M 85 86 L 100 135 L 115 86 Z" fill="#2563eb" fillOpacity="0.2" stroke="#60a5fa" strokeWidth="2.5" />
                
                {/* Core belt */}
                <rect x="90" y="135" width="20" height="8" rx="2" fill="#ef4444" stroke="#f87171" strokeWidth="1.5" />
                
                {/* Legs */}
                <path d="M 90 143 L 70 185" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <path d="M 110 143 L 130 185" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

                {/* Grid guidelines */}
                <circle cx="100" cy="100" r="85" stroke="#334155" strokeDasharray="3 6" strokeWidth="1" />
              </svg>

              {/* Float highlights */}
              <div className="absolute top-10 left-4 bg-[#1E293B]/90 border border-[#334155] px-2 py-1 rounded text-[10px] font-mono text-blue-400 shadow-md backdrop-blur-sm">
                EZ-Bar Curl
              </div>
              <div className="absolute bottom-10 right-4 bg-[#1E293B]/90 border border-[#334155] px-2 py-1 rounded text-[10px] font-mono text-emerald-400 shadow-md backdrop-blur-sm">
                Heavy Squat 100kg
              </div>
            </div>

            <div className="mt-4 text-left">
              <span className="text-xs text-slate-400 block mb-1">Highlight Program:</span>
              <p className="text-sm text-slate-200 font-semibold leading-snug">
                Peningkatan Massa Otot Lengan dan Pembentukan Bahu V-Taper Kokoh.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className="glass-card glass-card-hover p-5 rounded-2xl group cursor-pointer"
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[13px] text-slate-400 font-medium tracking-wide">
                  {stat.label}
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight text-left">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Target Muscle Selector Quick Grid */}
      <div className="space-y-6 text-left">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight">
              Akselerasi Otot Targetmu
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Pilih area untuk menjelajahi video instruksi biomekanika harian
            </p>
          </div>
          <button
            onClick={onExploreMuscles}
            className="text-sm font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors cursor-pointer"
          >
            Lihat Semua
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {musclesOverview.map((m) => (
            <div
              key={m.id}
              onClick={() => onSelectMuscle(m.id)}
              className="glass-card glass-card-hover p-4 rounded-xl cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <span className="text-[10px] uppercase font-mono font-bold">{m.id.substring(0,3)}</span>
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                {m.name}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                {m.desc}
              </p>
              <span className="text-[9px] text-slate-500 font-mono mt-2 block border-t border-[#334155] pt-1.5">
                {m.parts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
