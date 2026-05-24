/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserProfile, WorkoutSchedule } from "../types";
import { Sparkles, Calendar, Loader2, RefreshCw, Trophy, Dumbbell, ShieldCheck, HeartPulse } from "lucide-react";

interface SmartRecommendationProps {
  onPlanGeneratedState?: () => void;
}

export default function SmartRecommendation({ onPlanGeneratedState }: SmartRecommendationProps) {
  // Try loading previous profile/schedule from localStorage
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("muscle_user_profile");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      age: 24,
      height: 170,
      weight: 65,
      gender: "Laki-laki",
      level: "Pemula",
      goal: "Membentuk Otot"
    };
  });

  const [schedule, setSchedule] = useState<WorkoutSchedule | null>(() => {
    const saved = localStorage.getItem("muscle_workout_schedule");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return null;
  });

  const [tips, setTips] = useState<string>(() => {
    return localStorage.getItem("muscle_workout_tips") || "";
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: name === "age" || name === "height" || name === "weight" ? Number(value) : value
    }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/gemini/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error("Gagal mengkalkulasi program dari server.");
      }

      const data = await response.json();
      const generatedSchedule = data.recommendations;
      const generatedTips = data.tips;

      setSchedule(generatedSchedule);
      setTips(generatedTips);

      // Save to local storage
      localStorage.setItem("muscle_user_profile", JSON.stringify(profile));
      localStorage.setItem("muscle_workout_schedule", JSON.stringify(generatedSchedule));
      localStorage.setItem("muscle_workout_tips", generatedTips);

      if (onPlanGeneratedState) onPlanGeneratedState();
    } catch (err: any) {
      setError("Terjadi masalah jaringan atau server. Tolong coba beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSchedule(null);
    setTips("");
    localStorage.removeItem("muscle_workout_schedule");
    localStorage.removeItem("muscle_workout_tips");
  };

  const daysOfWeek = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

  return (
    <div className="space-y-8 text-left animate-fadeIn relative z-10">
      {/* Introduction head */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
          Sistem Rekomendasi Cerdas AI
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Rancang program latihan mingguan optimal yang disesuaikan secara dinamis dengan indeks massa tubuh, riwayat gym, dan target kebugaran Anda.
        </p>
      </div>

      {schedule ? (
        /* Recommendation Output View */
        <div className="space-y-6 animate-slideUp">
          {/* Header Dashboard Output */}
          <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative overflow-hidden shadow-2xl">
            <div className="absolute -top-3 -right-3 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>
            <div>
              <span className="text-xs font-bold font-mono text-emerald-400 flex items-center gap-1 uppercase block mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Program Siap Dijalankan!
              </span>
              <h2 className="text-2xl font-bold text-white font-display">
                Rencana Latihan Mingguanmu
              </h2>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="text-[10px] font-bold font-mono text-slate-400 bg-[#0F172A] border border-[#334155]/50 px-2 py-1 rounded-md">
                  {profile.goal}
                </span>
                <span className="text-[10px] font-bold font-mono text-slate-400 bg-[#0F172A] border border-[#334155]/50 px-2 py-1 rounded-md">
                  Level {profile.level}
                </span>
                <span className="text-[10px] font-bold font-mono text-slate-400 bg-[#0F172A] border border-[#334155]/50 px-2 py-1 rounded-md">
                  {profile.gender}
                </span>
                <span className="text-[10px] font-bold font-mono text-blue-400 bg-blue-600/10 px-2 py-1 rounded-md border border-blue-500/15">
                  {profile.weight} kg / {profile.height} cm
                </span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="bg-[#1E293B]/60 hover:bg-[#1E293B]/95 text-[#CBD5E1] font-bold text-xs px-4 py-2.5 rounded-xl border border-[#334155] flex items-center gap-1.5 transition-all hover:scale-102 active:scale-95 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 text-blue-500 animate-spin-slow" />
              Rancang Ulang Rencana
            </button>
          </div>

          {/* Core Schedule Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
            {daysOfWeek.map((day) => {
              const workout = schedule[day] || "Istirahat";
              const isRest = workout.toLowerCase().includes("istirahat") || workout === "Rest";
              return (
                <div
                  key={day}
                  className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                    isRest
                      ? "bg-[#0F172A]/30 border-[#334155]/40 text-slate-500"
                      : "glass-card glass-card-hover border-slate-800/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#334155]/60 pb-2 mb-3">
                      <span className="text-sm font-extrabold uppercase tracking-wider">{day}</span>
                      <Calendar className={`w-4 h-4 ${isRest ? "text-slate-600" : "text-blue-500"}`} />
                    </div>
                    <div className="text-left py-2">
                      <p className={`text-sm font-semibold tracking-tight leading-snug ${isRest ? "text-slate-400 font-normal italic" : "text-white font-bold"}`}>
                        {workout}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-2 border-t border-[#334155]/60 text-[10px] font-mono flex items-center justify-between">
                    <span>Durasi:</span>
                    <span className={isRest ? "text-slate-550" : "text-blue-400 font-bold"}>
                      {isRest ? "-" : "45-60 Mnt"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tips Box from AI */}
          {tips && (
            <div className="glass-card bg-blue-900/15 p-5 rounded-3xl border border-blue-500/20 flex items-start gap-4 text-left relative overflow-hidden shadow-xl">
              <div className="glass-blue-widget p-3 rounded-2xl text-blue-400 shrink-0">
                <HeartPulse className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">Catatan Tambahan Coach AI</span>
                <p className="text-[#CBD5E1] text-sm leading-relaxed">{tips}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Profile Intake Form */
        <div className="max-w-2xl mx-auto glass-card p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Age */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Umur (Tahun)
                </label>
                <input
                  type="number"
                  name="age"
                  required
                  min="12"
                  max="100"
                  value={profile.age}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none placeholder-slate-700 transition-all font-mono shadow-inner"
                  placeholder="e.g. 24"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Jenis Kelamin
                </label>
                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all font-mono cursor-pointer shadow-inner"
                >
                  <option value="Laki-laki" className="bg-[#0F172A] text-white">Laki-Laki</option>
                  <option value="Perempuan" className="bg-[#0F172A] text-white">Perempuan</option>
                </select>
              </div>

              {/* Height */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Tinggi Badan (cm)
                </label>
                <input
                  type="number"
                  name="height"
                  required
                  min="100"
                  max="250"
                  value={profile.height}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all font-mono shadow-inner"
                  placeholder="e.g. 170"
                />
              </div>

              {/* Weight */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Berat Badan (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  required
                  min="30"
                  max="300"
                  value={profile.weight}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all font-mono shadow-inner"
                  placeholder="e.g. 68"
                />
              </div>

              {/* Level */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Pengalaman Gym
                </label>
                <select
                  name="level"
                  value={profile.level}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all font-mono cursor-pointer shadow-inner"
                >
                  <option value="Pemula" className="bg-[#0F172A] text-white">Pemula (Baru mulai)</option>
                  <option value="Menengah" className="bg-[#0F172A] text-white">Menengah (1-2 tahun)</option>
                  <option value="Lanjutan" className="bg-[#0F172A] text-white">Lanjutan (Lebih dari 2 tahun)</option>
                </select>
              </div>

              {/* Fitness Goal */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">
                  Target Kebugaran
                </label>
                <select
                  name="goal"
                  value={profile.goal}
                  onChange={handleInputChange}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-all font-mono cursor-pointer shadow-inner"
                >
                  <option value="Membentuk Otot" className="bg-[#0F172A] text-white">Membentuk Otot (Hypertrophy)</option>
                  <option value="Bulking" className="bg-[#0F172A] text-white">Bulking (Menaikkan Berat Bersih)</option>
                  <option value="Cutting" className="bg-[#0F172A] text-white">Cutting (Mengikis Lemak)</option>
                  <option value="Meningkatkan Kekuatan" className="bg-[#0F172A] text-white">Meningkatkan Kekuatan (Power)</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-red-450 text-center animate-slideUp bg-red-950/20 py-2.5 rounded-lg border border-red-500/20">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl text-base flex items-center justify-center gap-2 hover:scale-[1.01] transition-all cursor-pointer shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  Menerka Program Latihan Terbaik...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-white animate-pulse" />
                  Buat Rencana Latihan Mingguan
                </>
              )}
            </button>
          </form>

          {/* Loading Skeleton Simulation for interactive feedback */}
          {loading && (
            <div className="mt-8 space-y-4 animate-pulse">
              <div className="h-6 bg-[#334155]/40 rounded w-1/3"></div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-[#1E293B]/40 h-28 rounded-xl border border-[#334155]/60"></div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
