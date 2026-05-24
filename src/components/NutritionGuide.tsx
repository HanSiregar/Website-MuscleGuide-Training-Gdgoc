/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { NUTRITION_DATA } from "../data";
import { NutritionMeal } from "../types";
import { Flame, Dumbbell, Apple, Sparkles, CheckCircle } from "lucide-react";

export default function NutritionGuide() {
  const [filterCategory, setFilterCategory] = useState<"Bulking" | "Cutting" | "Muscle Gain">("Bulking");

  const categoriesSet: ("Bulking" | "Cutting" | "Muscle Gain")[] = ["Bulking", "Cutting", "Muscle Gain"];

  const filteredItems = NUTRITION_DATA.filter((item) => item.category === filterCategory);

  return (
    <div className="space-y-8 text-left animate-fadeIn relative z-10">
      {/* Intro */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
          Kata Kunci Nutrisi & Program Diet Mandiri
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Otot dibangun di gym, tetapi dibentuk di dapur. Cari tahu bahan makanan padat nutrisi makro terbaik pendukung program latihan harian Anda.
        </p>
      </div>

      {/* Category Tabs Selector with counts */}
      <div className="flex flex-wrap gap-2 border-b border-[#334155] pb-3">
        {categoriesSet.map((cat) => {
          const isActive = filterCategory === cat;
          const count = NUTRITION_DATA.filter(n => n.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/30"
                  : "bg-[#1E293B]/40 text-[#CBD5E1] hover:text-white border border-[#334155] backdrop-blur-sm"
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? "bg-blue-500 text-white" : "bg-[#0F172A] text-slate-400 border border-[#334155]/50"}`}>
                {count} Menu
              </span>
            </button>
          );
        })}
      </div>

      {/* Nutrition Category Insights Header */}
      <div className="glass-card p-6 rounded-3xl flex items-start gap-4 text-left relative overflow-hidden shadow-xl">
        <div className="glass-blue-widget p-3 rounded-2xl text-blue-400 shrink-0">
          <Apple className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-white font-display">
            {filterCategory === "Bulking" && "Tips Fase Bulking: Fokus Surplus Kalori Sehat"}
            {filterCategory === "Cutting" && "Tips Fase Cutting: Fokus Defisit Kalori Disiplin"}
            {filterCategory === "Muscle Gain" && "Tips Fase Lean Muscle-Gain: Fokus Protein Bersih"}
          </h3>
          <p className="text-xs text-[#CBD5E1] leading-relaxed md:max-w-4xl">
            {filterCategory === "Bulking" && "Bulking bukan berarti bebas memakan junk food. Fokus lah pada asupan kalori bersih tinggi karbohidrat kompleks (oat, pisang, nasi) yang dipadukan protein berkualitas tinggi. Lakukan latihan angkat beban progresif (increasing load) untuk mencegah penumpukan lemak berlebih."}
            {filterCategory === "Cutting" && "Defisit kalori sekitar 15-20% di bawah batas TDEE adalah cara teraman. Konsumsi sayuran berserat tinggi untuk menahan nafsu makan, tingkatkan asupan protein sedikit lebih tinggi untuk mencegah katabolisme (pengikisan) otot selama periode pembakaran lemak berlangsung."}
            {filterCategory === "Muscle Gain" && "Fokus pada pembentukan otot kering tanpa disertai banyak penambahan air atau lemak trans. Gunakan asupan quinoa, ikan salmon, sirloin sapi bersih, dan konsumsi creatine secara terjadwal untuk mempertahankan sitokin hidrasi kekuatan serabut otot."}
          </p>
        </div>
      </div>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slideUp">
        {filteredItems.map((item: NutritionMeal, index: number) => (
          <div
            key={index}
            className="group glass-card glass-card-hover p-6 rounded-3xl relative flex flex-col justify-between shadow-lg"
          >
            <div className="space-y-4">
              {/* Category tag */}
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold font-mono tracking-wider text-slate-400 bg-[#0F172A] px-2.5 py-0.5 rounded-full uppercase border border-[#334155]">
                  {item.category}
                </span>
                <CheckCircle className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Title food */}
              <h3 className="text-base font-bold text-white leading-snug font-display group-hover:text-blue-400 transition-colors">
                {item.name}
              </h3>

              {/* Metrics block */}
              <div className="grid grid-cols-2 gap-2 bg-[#0F172A]/70 p-3 rounded-2xl border border-[#334155] text-center shadow-inner">
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Protein</span>
                  <span className="text-sm font-extrabold text-emerald-400 font-mono mt-0.5 block">{item.protein}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block uppercase font-mono">Kalori</span>
                  <span className="text-sm font-extrabold text-orange-400 font-mono mt-0.5 block">{item.calories} Kkal</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-1 text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Fungsi Fisiologis :</span>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {item.benefits}
                </p>
              </div>
            </div>

            {/* Quick action simulation */}
            <div className="mt-6 pt-3 border-t border-[#334155]/60 text-[10px] font-mono font-medium text-slate-400 flex justify-between items-center">
              <span>Satuan Porsi:</span>
              <span className="font-bold text-slate-400">100-150 gram</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
