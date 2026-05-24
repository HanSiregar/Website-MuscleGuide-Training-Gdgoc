/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Scale, Flame, Beef, HelpCircle } from "lucide-react";

export default function FitnessCalculator() {
  const [activeCalculator, setActiveCalculator] = useState<"bmi" | "calories" | "protein">("bmi");

  // State parameters for calculations
  const [weight, setWeight] = useState<number>(65);
  const [height, setHeight] = useState<number>(170); // cm
  const [age, setAge] = useState<number>(24);
  const [gender, setGender] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [activityLevel, setActivityLevel] = useState<string>("1.55"); // Moderate weightlifting
  const [goalType, setGoalType] = useState<string>("muscle-gain"); // bulking, cutting, maintenance, strength

  // 1. BMI Calculation
  const heightInMeters = height / 100;
  const bmiValue = heightInMeters > 0 ? Number((weight / (heightInMeters * heightInMeters)).toFixed(1)) : 0;

  let bmiCategory = "";
  let bmiColor = "";
  let bmiDescription = "";

  if (bmiValue < 18.5) {
    bmiCategory = "Berat Badan Kurang (Underweight)";
    bmiColor = "text-yellow-400";
    bmiDescription = "Anda disarankan untuk mengonsumsi kalori surplus (bulking sehat) untuk menaikkan berat badan ke rentang ideal Anda.";
  } else if (bmiValue >= 18.5 && bmiValue < 25) {
    bmiCategory = "Berat Badan Normal (Ideal)";
    bmiColor = "text-emerald-400";
    bmiDescription = "Selamat! Berat badan Anda berada di posisi ideal. Fokus saat ini adalah recomposition tubuh (membentuk otot kering).";
  } else if (bmiValue >= 25 && bmiValue < 30) {
    bmiCategory = "Kelebihan Berat Badan (Overweight)";
    bmiColor = "text-warning";
    bmiDescription = "Anda berada di kategori kelebihan berat badan ringan. Coba defisit kalori halus (cutting) guna mengikis lemak.";
  } else {
    bmiCategory = "Obesitas";
    bmiColor = "text-red-500";
    bmiDescription = "Tingkat penumpukan lemak cukup tinggi. Fokus pada latihan angkat beban komparatif dibarengi defisit kalori disiplin.";
  }

  // 2. Daily Calories Calculation (Mifflin-St Jeor Equation)
  // BMR Formula
  const bmr = gender === "Laki-laki"
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  const tdee = Math.round(bmr * Number(activityLevel));

  let finalCalories = tdee;
  let caloriesDescription = "";

  if (goalType === "cutting") {
    finalCalories = tdee - 400;
    caloriesDescription = "Target Defisit Kalori: Ditujukan untuk pemangkasan simpanan lemak tubuh sembari mempertahankan integritas massa otot.";
  } else if (goalType === "bulking") {
    finalCalories = tdee + 400;
    caloriesDescription = "Target Surplus Kalori: Diperlukan untuk memicu anabolisme tubuh dalam merekrut jaringan protein otot baru.";
  } else {
    caloriesDescription = "Target Pemeliharaan Kalori: Menahan kestabilan komponen berat badan sembari fokus merestrukturisasi komposisi otot kering.";
  }

  // 3. Protein Requirement Calculation
  // Protein multiplier based on goals: cutting need more protein to preserve muscle (e.g. 2.2g/kg), bulking (e.g. 1.8g/kg), default (e.g. 2.0g/kg)
  const proteinMultiplier = goalType === "cutting" ? 2.2 : goalType === "bulking" ? 1.8 : 2.0;
  const proteinQuantity = Math.round(weight * proteinMultiplier);
  const proteinCaloricVolume = proteinQuantity * 4; // 1 gram protein = 4 calories

  return (
    <div className="space-y-8 text-left animate-fadeIn">
      {/* Intro */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
          Kalkulator Kebugaran & Nutrisi
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Ketahui matriks vital tubuh Anda secara presisi guna menentukan target nutrisi makro yang realistis dan aman dijalankan.
        </p>
      </div>

      {/* Tabs Selector for Calculators */}
      <div className="flex border-b border-[#334155]">
        <button
          onClick={() => setActiveCalculator("bmi")}
          className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
            activeCalculator === "bmi"
              ? "border-blue-500 text-blue-400 font-extrabold bg-[#1E293B]/20 rounded-t-xl"
              : "border-transparent text-[#CBD5E1] hover:text-white hover:bg-white/5"
          }`}
        >
          BMI Calculator
        </button>
        <button
          onClick={() => setActiveCalculator("calories")}
          className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
            activeCalculator === "calories"
              ? "border-blue-500 text-blue-400 font-extrabold bg-[#1E293B]/20 rounded-t-xl"
              : "border-transparent text-[#CBD5E1] hover:text-white hover:bg-white/5"
          }`}
        >
          Daily Calories Calculator
        </button>
        <button
          onClick={() => setActiveCalculator("protein")}
          className={`px-6 py-3 font-semibold text-sm border-b-2 transition-all cursor-pointer ${
            activeCalculator === "protein"
              ? "border-blue-500 text-blue-400 font-extrabold bg-[#1E293B]/20 rounded-t-xl"
              : "border-transparent text-[#CBD5E1] hover:text-white hover:bg-white/5"
          }`}
        >
          Protein Calculator
        </button>
      </div>

      {/* Calculator Body - Horizontal Layout: Input Kiri, Hasil Kanan */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch shadow-xl relative z-10">
        
        {/* Left Input Fields Column */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-white font-display uppercase tracking-wide flex items-center gap-2">
              {activeCalculator === "bmi" && <Scale className="w-5 h-5 text-blue-500" />}
              {activeCalculator === "calories" && <Flame className="w-5 h-5 text-orange-500" />}
              {activeCalculator === "protein" && <Beef className="w-5 h-5 text-emerald-500" />}
              <span>Konfigurasi Parameter Fisik</span>
            </h3>

            {/* Weight Slider input */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-slate-400 uppercase">Berat Badan</span>
                <span className="text-sm font-bold font-mono text-white">{weight} kg</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-1 bg-[#0F172A] rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Height Slider input */}
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-xs font-bold text-[#CBD5E1] uppercase">Tinggi Badan</span>
                <span className="text-sm font-bold font-mono text-white">{height} cm</span>
              </div>
              <input
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-1 bg-[#0F172A] rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            {/* Interactive Age & Gender Selector for TDEE Caloric computations */}
            {(activeCalculator === "calories" || activeCalculator === "protein") && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-2">Umur Anda</label>
                  <input
                    type="number"
                    min="15"
                    max="80"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full bg-[#0F172A]/70 border border-[#334155] rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-blue-500/50 backdrop-blur-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-2">Jenis Kelamin</label>
                  <select
                    value={gender}
                    onChange={(e: any) => setGender(e.target.value)}
                    className="w-full bg-[#0F172A]/70 border border-[#334155] rounded-xl px-4 py-3 text-sm text-white focus:outline-none backdrop-blur-sm cursor-pointer"
                  >
                    <option value="Laki-laki">Laki-Laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>
            )}

            {/* Calories specific selectors */}
            {activeCalculator === "calories" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-2">Intensitas Latihan Fisik</label>
                  <select
                    value={activityLevel}
                    onChange={(e) => setActivityLevel(e.target.value)}
                    className="w-full bg-[#0F172A]/70 border border-[#334155] rounded-xl px-3 py-3 text-sm text-[#CBD5E1] focus:outline-none backdrop-blur-sm cursor-pointer"
                  >
                    <option value="1.2">Sangat Jarang / Menganggur (Sedentary)</option>
                    <option value="1.375">Ringan (Olahraga ringan 1-3 hari/minggu)</option>
                    <option value="1.55">Sedang (Latihan intensitas sedang 3-5 hari/minggu)</option>
                    <option value="1.725">Sangat Aktif (Latihan angkat beban berat 6-7 hari/minggu)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-2">Rencana Target Nutrisi</label>
                  <select
                    value={goalType}
                    onChange={(e) => setGoalType(e.target.value)}
                    className="w-full bg-[#0F172A]/70 border border-[#334155] rounded-xl px-3 py-3 text-sm text-[#CBD5E1] focus:outline-none backdrop-blur-sm cursor-pointer"
                  >
                    <option value="cutting">Mengikis Lemak Tubuh (Cutting Defisit)</option>
                    <option value="maintenance">Membentuk Tubuh Kering (Maintenance)</option>
                    <option value="bulking">Surplus Berat Bersih (Bulking Sehat)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Protein specific goal trigger */}
            {activeCalculator === "protein" && (
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase mb-2">Gaya Hidup & Diet Latihan</label>
                <select
                  value={goalType}
                  onChange={(e) => setGoalType(e.target.value)}
                  className="w-full bg-[#0F172A]/70 border border-[#334155] rounded-xl px-3 py-3 text-sm text-[#CBD5E1] focus:outline-none backdrop-blur-sm cursor-pointer"
                >
                  <option value="bulking">Pembentukan Otot Sedang (Surplus Ringan - 1.8g/kg)</option>
                  <option value="maintenance">Rekonstruksi Kebugaran (Normal - 2.0g/kg)</option>
                  <option value="cutting">Pemangkasan Lemak Ketat (Protein Tinggi - 2.2g/kg)</option>
                </select>
              </div>
            )}
          </div>

          <div className="glass-blue-widget p-3.5 rounded-xl text-[11px] text-slate-300 flex items-start gap-2 leading-relaxed">
            <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
            <span>Formulasi dihitung secara saintifik mengadopsi standar kedokteran olahraga Mifflin-St Jeor dan BMI WHO internasional.</span>
          </div>
        </div>

        {/* Right Output Results Column */}
        <div className="lg:col-span-6 bg-[#0F172A]/80 p-6 rounded-2xl border border-[#334155] flex flex-col justify-between text-left relative backdrop-blur-sm shadow-inner">
          
          {/* Output 1: BMI Selector display */}
          {activeCalculator === "bmi" && (
            <div className="space-y-6 animate-fadeIn flex flex-col h-full justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Skor Indeks Massa Tubuh</span>
                <div className="flex items-baseline space-x-2.5">
                  <span className="text-5xl font-mono font-extrabold text-blue-400">{bmiValue}</span>
                  <span className="text-sm font-semibold text-slate-400">Score</span>
                </div>

                <div className="mt-4">
                  <span className="text-[11px] text-slate-400 block">Klasifikasi BMI Anda:</span>
                  <p className={`text-base font-extrabold mt-1 uppercase tracking-wide ${bmiColor}`}>
                    {bmiCategory}
                  </p>
                </div>
              </div>

              {/* Progress scale bar of BMI */}
              <div className="space-y-2 py-4">
                <div className="relative w-full bg-[#0F172A] h-2.5 rounded-full overflow-hidden border border-[#334155] flex">
                  <div className="bg-yellow-400 h-full flex-1" title="Kurang (18.5)"></div>
                  <div className="bg-emerald-400 h-full flex-1" title="Normal (18.5 - 25)"></div>
                  <div className="bg-warning h-full flex-1" title="Kelebihan (25 - 30)"></div>
                  <div className="bg-red-500 h-full flex-1" title="Obesitas (>30)"></div>

                  {/* Marker representation of value */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-white border border-slate-950 shadow-md"
                    style={{ left: `${Math.min(98, Math.max(2, (bmiValue / 40) * 100))}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-[8px] font-mono text-slate-500">
                  <span>10.0</span>
                  <span>18.5 (Kurang)</span>
                  <span>25.0 (Ideal)</span>
                  <span>30.0 (Lebih)</span>
                  <span>40.0</span>
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed bg-[#0F172A]/80 p-4 rounded-xl border border-[#334155]">
                {bmiDescription}
              </div>
            </div>
          )}

          {/* Output 2: Daily Calories Calculator display */}
          {activeCalculator === "calories" && (
            <div className="space-y-6 animate-fadeIn flex flex-col h-full justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Kebutuhan Kalori Harian (TDEE)</span>
                <div className="flex items-baseline space-x-2.5">
                  <span className="text-5xl font-mono font-extrabold text-orange-400">{finalCalories}</span>
                  <span className="text-sm font-semibold text-slate-400">Kkal / Hari</span>
                </div>

                <div className="mt-4 space-y-1">
                  <span className="text-[11px] text-slate-400 block">Metabolisme Basal BMR (Tanpa aktivitas):</span>
                  <p className="text-sm font-extrabold text-slate-300 font-mono">
                    ~{Math.round(bmr)} Kkal / Hari
                  </p>
                </div>
              </div>

              <div className="bg-[#0F172A]/80 p-4 rounded-xl border border-[#334155] space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Aturan Pencapaian Target:</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {caloriesDescription}
                </p>
              </div>

              <p className="text-[11px] text-slate-500 text-center leading-normal">
                Surplus/Defisit kalori sekitar 15-20% terbukti paling aman untuk menjaga agar massa otot tidak ikut terkikis selama penurunan berat badan harian.
              </p>
            </div>
          )}

          {/* Output 3: Protein calculator display */}
          {activeCalculator === "protein" && (
            <div className="space-y-6 animate-fadeIn flex flex-col h-full justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Target Protein Harian</span>
                <div className="flex items-baseline space-x-2.5">
                  <span className="text-5xl font-mono font-extrabold text-emerald-400">{proteinQuantity}</span>
                  <span className="text-sm font-semibold text-slate-400">Gram / Hari</span>
                </div>

                <div className="mt-4 space-y-1">
                  <span className="text-[11px] text-slate-400 block">Volume Energi Kalori dari Protein:</span>
                  <p className="text-sm font-extrabold text-slate-300 font-mono">
                    {proteinCaloricVolume} Kkal (~{(proteinCaloricVolume / 4).toFixed(0)} Kalori Makro)
                  </p>
                </div>
              </div>

              <div className="bg-[#0F172A]/80 p-4 rounded-xl border border-[#334155]">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Tips Konsumsi Protein:</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Penuhi jumlah {proteinQuantity}g ini dari dada ayam kukus (mengandung ~31g protein/100g), telur bulat, tempe, susu kedelai atau suplemen whey protein. Bagi asupan ini menjadi 3-4 kali makan berat setiap 4 jam.
                </p>
              </div>

              <p className="text-[11px] text-slate-500 text-center leading-normal">
                Rasio protein {proteinMultiplier}g per kilogram berat badan adalah aturan emas terkini dalam jurnal fitness pembentukan otot internasional.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
