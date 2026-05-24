/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MUSCLE_DATA } from "../data";
import { MuscleCategory, Exercise } from "../types";
import { ChevronLeft, Info, HelpCircle, AlertCircle, Sparkles, Star, CheckCircle2 } from "lucide-react";

interface MuscleGuideProps {
  initialMuscleId?: string;
}

export default function MuscleGuide({ initialMuscleId }: MuscleGuideProps) {
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleCategory | null>(null);

  useEffect(() => {
    if (initialMuscleId) {
      const match = MUSCLE_DATA.find((m) => m.id === initialMuscleId);
      if (match) setSelectedMuscle(match);
    }
  }, [initialMuscleId]);

  const handleSelectMuscle = (muscle: MuscleCategory) => {
    setSelectedMuscle(muscle);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setSelectedMuscle(null);
  };

  // Custom Inline SVG anatomical thumbnail builder for previewing muscles
  const renderAnatomyIcon = (muscleId: string) => {
    const isSelected = selectedMuscle?.id === muscleId;
    return (
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center border transition-all duration-300 ${
        isSelected ? "bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-900/30" : "bg-[#0F172A]/60 border-[#334155] text-slate-400 group-hover:text-blue-500 backdrop-blur-sm"
      }`}>
        <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="2.5">
          {muscleId === "bicep" && (
            <>
              <path d="M12 40 C 20 25, 35 25, 42 40" strokeWidth="4" className={isSelected ? "stroke-white" : "stroke-blue-500"} />
              <path d="M42 40 L 52 40 M 12 40 L 6 40" />
              <circle cx="27" cy="27" r="4" fill="currentColor" />
            </>
          )}
          {muscleId === "tricep" && (
            <>
              <path d="M16 42 C 24 55, 38 55, 46 42" strokeWidth="4" className={isSelected ? "stroke-white" : "stroke-blue-400"} />
              <path d="M46 42 L 54 42 M 16 42 L 8 42" />
              <circle cx="31" cy="49" r="3" fill="currentColor" />
            </>
          )}
          {muscleId === "dada" && (
            <>
              <path d="M 12 32 L 52 32 M 32 12 L 32 52" strokeWidth="1" strokeDasharray="2 2" />
              <path d="M 16 26 C 24 20, 32 20, 48 26 C 32 38, 24 38, 16 26" fill={isSelected ? "rgba(255,255,255,0.2)" : "rgba(37,99,235,0.15)"} stroke="currentColor" strokeWidth="3" />
            </>
          )}
          {muscleId === "bahu" && (
            <>
              <circle cx="32" cy="32" r="10" strokeWidth="3" />
              <path d="M 14 32 C 14 16, 50 16, 50 32" strokeWidth="3" className="stroke-blue-500" />
            </>
          )}
          {muscleId === "punggung" && (
            <>
              <path d="M 16 16 L 32 48 L 48 16" strokeWidth="3" className="stroke-blue-500" />
              <path d="M 24 24 L 32 16 L 40 24" strokeWidth="2" />
            </>
          )}
          {muscleId === "abs" && (
            <>
              <rect x="22" y="16" width="20" height="32" rx="4" strokeWidth="2.5" />
              <line x1="22" y1="26" x2="42" y2="26" />
              <line x1="22" y1="34" x2="42" y2="34" />
              <line x1="22" y1="42" x2="42" y2="42" />
              <line x1="32" y1="16" x2="32" y2="48" strokeWidth="1.5" />
            </>
          )}
          {muscleId === "kaki" && (
            <>
              <path d="M 20 12 L 26 48 M 44 12 L 38 48" strokeWidth="4" className="stroke-blue-500" />
              <circle cx="26" cy="48" r="4" fill="currentColor" />
              <circle cx="38" cy="48" r="4" fill="currentColor" />
            </>
          )}
        </svg>
      </div>
    );
  };

  // Render detail view of a single muscle
  if (selectedMuscle) {
    return (
      <div className="space-y-8 text-left animate-slideUp relative z-10">
        {/* Breadcrumb back button */}
        <button
          onClick={handleBack}
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-white bg-[#1E293B]/50 border border-[#334155] px-4 py-2 rounded-xl transition-all hover:bg-[#1E293B]/80 cursor-pointer backdrop-blur-sm shadow-md"
        >
          <ChevronLeft className="w-5 h-5 text-blue-500" />
          <span className="font-semibold text-sm">Kembali ke Panduan Otot</span>
        </button>

        {/* Muscle Header Card */}
        <div className="relative glass-card p-6 sm:p-8 rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            {renderAnatomyIcon(selectedMuscle.id)}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold font-mono text-blue-500 tracking-wider uppercase block mb-1">
                Kategori Otot Anatomi
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white uppercase tracking-tight">
                {selectedMuscle.name}
              </h1>
              <p className="text-sm font-mono text-slate-400 italic">
                {selectedMuscle.englishName}
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-xs font-semibold text-slate-400">Tingkat Kesulitan:</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold font-mono uppercase ${
                selectedMuscle.difficulty === "Mudah"
                  ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                  : selectedMuscle.difficulty === "Sedang"
                  ? "bg-warning/15 text-warning border border-warning/20"
                  : "bg-red-500/15 text-red-400 border border-red-500/20"
              }`}>
                {selectedMuscle.difficulty}
              </span>
            </div>
          </div>

          <p className="text-slate-200 text-base leading-relaxed mb-6 max-w-3xl">
            {selectedMuscle.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-[#334155]">
            <div className="bg-[#0F172A]/70 p-4 rounded-xl border border-[#334155]/60 shadow-inner">
              <div className="flex items-center space-x-2 text-blue-400 font-bold text-sm mb-2 uppercase">
                <Info className="w-4 h-4" />
                <span>Fungsi Utama</span>
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {selectedMuscle.function}
              </p>
            </div>

            <div className="bg-[#0F172A]/70 p-4 rounded-xl border border-[#334155]/60 shadow-inner">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm mb-2 uppercase">
                <Star className="w-4 h-4" />
                <span>Manfaat Melatih</span>
              </div>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {selectedMuscle.benefits}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Exercises Section */}
        <div className="space-y-6">
          <div className="border-b border-[#334155] pb-3">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
              Latihan Rekomendasi ({selectedMuscle.exercises.length})
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Program latihan teruji klinis untuk pembuahan hipertrofi optimal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedMuscle.exercises.map((ex: Exercise, idx: number) => (
              <div
                key={ex.id}
                className="glass-card p-6 rounded-2xl flex flex-col justify-between shadow-lg relative"
              >
                {/* Exercise Summary Head */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold font-mono text-blue-500 bg-blue-500/5 border border-blue-500/10 px-2 py-0.5 rounded-full uppercase">
                        Gerakan #{idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-blue-400 transition-colors">
                        {ex.name}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-slate-400 bg-[#0F172A]/80 border border-[#334155] px-2.5 py-1 rounded-lg">
                      {ex.equipment}
                    </span>
                  </div>

                  {/* Sets and Reps parameters */}
                  <div className="grid grid-cols-3 gap-2 bg-[#0F172A]/60 p-2.5 rounded-xl border border-[#334155]/60 text-center text-[10px] sm:text-xs shadow-inner">
                    <div>
                      <span className="text-slate-500 uppercase block font-medium">Target</span>
                      <span className="text-slate-200 mt-0.5 block font-bold truncate">{ex.targetMuscle}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 uppercase block font-medium">Aturan Set</span>
                      <span className="text-blue-400 mt-0.5 block font-extrabold">{ex.sets} Set</span>
                    </div>
                    <div>
                      <span className="text-slate-500 uppercase block font-medium">Repetisi</span>
                      <span className="text-emerald-400 mt-0.5 block font-extrabold">{ex.reps} Reps</span>
                    </div>
                  </div>

                  {/* Steps list */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-400 block uppercase">Langkah Langkah:</span>
                    <ol className="space-y-1.5 pl-3 border-l-2 border-[#334155]">
                      {ex.steps.map((step, sIdx) => (
                        <li key={sIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Common Mistakes box */}
                <div className="mt-5 pt-4 border-t border-[#334155]/60 bg-red-500/10 p-3 rounded-xl border border-red-500/20 text-slate-300 shadow-sm">
                  <span className="text-[11px] font-bold text-red-400 flex items-center gap-1.5 uppercase mb-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Kesalahan Umum:
                  </span>
                  <ul className="space-y-1 bullet pl-1.5 list-disc text-slate-400 text-xs text-left">
                    {ex.mistakes.map((mistake, mIdx) => (
                      <li key={mIdx} className="leading-snug">
                        {mistake}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Render list selector grid
  return (
    <div className="space-y-8 text-left animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
          Kamus Biomekanika & Panduan Otot
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Ketahui anatomi fisiologis dari masing-masing sudut otot utama, cara melatihnya yang aman, serta repetisi pemecah rekor.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MUSCLE_DATA.map((muscle) => (
          <div
            key={muscle.id}
            onClick={() => handleSelectMuscle(muscle)}
            className="group glass-card glass-card-hover p-6 rounded-3xl cursor-pointer relative overflow-hidden flex flex-col justify-between shadow-lg"
          >
            <div className="absolute -top-3 -right-3 w-28 h-28 bg-blue-600/5 rounded-full blur-2xl group-hover:bg-blue-600/10 transition-colors"></div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                {renderAnatomyIcon(muscle.id)}
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                  muscle.difficulty === "Mudah"
                    ? "text-emerald-400 bg-emerald-500/15"
                    : muscle.difficulty === "Sedang"
                    ? "text-warning bg-warning/15"
                    : "text-red-400 bg-red-500/15"
                }`}>
                  {muscle.difficulty}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 tracking-tight transition-colors">
                  {muscle.name}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5 block italic truncate">
                  {muscle.englishName}
                </p>
              </div>

              <p className="text-[#CBD5E1] text-sm leading-relaxed line-clamp-3">
                {muscle.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#334155]/60 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                {muscle.exercises.length} Gerakan Rekomendasi
              </span>
              <button className="text-xs font-bold text-blue-500 hover:text-blue-400 flex items-center gap-1 cursor-pointer">
                Lihat Panduan
                <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
