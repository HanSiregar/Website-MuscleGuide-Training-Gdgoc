/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ProgressLog } from "../types";
import { LineChart, Plus, Trash2, Calendar, Scale, Activity, Eye, Dumbbell, Sparkles } from "lucide-react";

export default function ProgressTracker() {
  // Setup default mock metrics if local storage is blank
  const [logs, setLogs] = useState<ProgressLog[]>(() => {
    const saved = localStorage.getItem("muscle_progress_logs");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      { id: "log-1", date: "2026-05-01", weight: 70.5, armCircumference: 32.5, chestCircumference: 98, targetWeight: 68 },
      { id: "log-2", date: "2026-05-07", weight: 69.8, armCircumference: 32.7, chestCircumference: 98.2, targetWeight: 68 },
      { id: "log-3", date: "2026-05-14", weight: 68.9, armCircumference: 33.1, chestCircumference: 99.0, targetWeight: 68 },
      { id: "log-4", date: "2026-05-21", weight: 68.2, armCircumference: 33.4, chestCircumference: 99.5, targetWeight: 68 },
    ];
  });

  // New Log inputs
  const [newLog, setNewLog] = useState({
    date: new Date().toISOString().split("T")[0],
    weight: 68,
    armCircumference: 33,
    chestCircumference: 99,
    targetWeight: 68
  });

  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    localStorage.setItem("muscle_progress_logs", JSON.stringify(logs));
  }, [logs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewLog(prev => ({
      ...prev,
      [name]: name === "date" ? value : Number(value)
    }));
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    const created: ProgressLog = {
      id: "log-" + Date.now(),
      date: newLog.date,
      weight: newLog.weight,
      armCircumference: newLog.armCircumference,
      chestCircumference: newLog.chestCircumference,
      targetWeight: newLog.targetWeight,
    };
    // Append and sort by date ascending
    const updated = [...logs, created].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setLogs(updated);
    setShowAddForm(false);
  };

  const handleDeleteLog = (id: string) => {
    const updated = logs.filter(l => l.id !== id);
    setLogs(updated);
  };

  // Get most recent log and targets
  const latestLog = logs[logs.length - 1] || null;
  const initialLog = logs[0] || null;

  const currentWeight = latestLog ? latestLog.weight : 0;
  const targetWeight = latestLog ? latestLog.targetWeight : 68;
  const initialWeight = initialLog ? initialLog.weight : currentWeight;

  const currentArm = latestLog ? latestLog.armCircumference : 0;
  const currentChest = latestLog ? latestLog.chestCircumference : 0;

  // Calculate Progress Percentages
  const weightDistanceTotal = Math.abs(initialWeight - targetWeight);
  const weightDistanceDone = Math.abs(initialWeight - currentWeight);
  const progressPercent = weightDistanceTotal > 0 
    ? Math.min(100, Math.round((weightDistanceDone / weightDistanceTotal) * 100)) 
    : 100;

  // ------------------- PREMIUM SVG LINE CHART GENERATOR -------------------
  const renderSvgChart = () => {
    if (logs.length < 2) {
      return (
        <div className="h-64 flex items-center justify-center text-slate-500 font-medium">
          Dibutuhkan minimal 2 entri data untuk menggambar grafik timeline.
        </div>
      );
    }

    // Chart dimensions
    const width = 600;
    const height = 240;
    const padding = 40;

    const weights = logs.map(l => l.weight);
    const minWeight = Math.min(...weights) - 1;
    const maxWeight = Math.max(...weights) + 1;
    const weightRange = maxWeight - minWeight;

    // Generate coordinates
    const points = logs.map((log, index) => {
      const x = padding + (index * (width - 2 * padding)) / (logs.length - 1);
      const y = height - padding - ((log.weight - minWeight) * (height - 2 * padding)) / weightRange;
      return { x, y, log };
    });

    // Build the SVG path
    let pathString = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      pathString += ` L ${points[i].x} ${points[i].y}`;
    }

    // Build the gradient area path
    const areaPathString = `${pathString} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    return (
      <div className="w-full overflow-x-auto pb-2 scrollbar-thin">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto text-slate-800" fill="none">
          {/* Grids and Axis lines */}
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#334155" strokeWidth="1.5" />
          
          {/* Horizontal Gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
            const y = padding + ratio * (height - 2 * padding);
            const value = (maxWeight - ratio * weightRange).toFixed(1);
            return (
              <g key={idx}>
                <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                <text x={padding - 8} y={y + 4} textAnchor="end" className="fill-slate-500 text-[10px] font-mono font-bold">
                  {value}kg
                </text>
              </g>
            );
          })}

          {/* Area under the line */}
          <path d={areaPathString} fill="url(#chartGradient)" />

          {/* Glowing Line */}
          <path d={pathString} stroke="#2563eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Dots and Labels */}
          {points.map((pt, index) => {
            const formattedDate = pt.log.date.substring(5); // MM-DD
            return (
              <g key={pt.log.id} className="group cursor-pointer">
                <circle cx={pt.x} cy={pt.y} r="5" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
                <circle cx={pt.x} cy={pt.y} r="10" fill="#2563eb" fillOpacity="0" className="hover:fill-opacity-20 transition-all duration-200" />
                {/* Weight text inside dot hover popup */}
                <text x={pt.x} y={pt.y - 12} textAnchor="middle" className="fill-blue-400 text-[11px] font-bold font-mono">
                  {pt.log.weight}
                </text>
                {/* Date axis label */}
                <text x={pt.x} y={height - padding + 16} textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                  {formattedDate}
                </text>
              </g>
            );
          })}

          {/* Definitions */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-8 text-left animate-fadeIn">
      {/* Intro section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
            Dasbor Pelacakan Progres
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Pantau pergerakan berat badan, lingkar otot dada/lengan, dan bandingkan performa tubuh terhadap target.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4 text-white" />
          Tambah Catatan Fisik
        </button>
      </div>

      {/* Form modal backdrop / Card dropdown */}
      {showAddForm && (
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 animate-slideUp max-w-xl">
          <h3 className="text-lg font-bold text-white font-display">Tambah Entri Sesi Timbangan Baru</h3>
          <form onSubmit={handleAddLog} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Tanggal</label>
              <input
                type="date"
                name="date"
                required
                value={newLog.date}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Berat (kg)</label>
              <input
                type="number"
                step="0.1"
                name="weight"
                required
                value={newLog.weight}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Lengan (cm)</label>
              <input
                type="number"
                step="0.1"
                name="armCircumference"
                required
                value={newLog.armCircumference}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Dada (cm)</label>
              <input
                type="number"
                step="0.1"
                name="chestCircumference"
                required
                value={newLog.chestCircumference}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white"
              />
            </div>
            <div className="col-span-2 sm:col-span-4 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white"
              >
                Batalkan
              </button>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-1.5 rounded-lg transition-all"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Metrics Cards row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Card 1: Weight status */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 text-left">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-1">Berat Saat Ini</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white font-display">{currentWeight}</span>
            <span className="text-sm font-semibold text-slate-400">kg</span>
          </div>
          <span className="text-[10px] text-slate-400 block mt-2 text-left">
            Target Selesai: <strong className="text-blue-400 font-extrabold font-mono">{targetWeight}kg</strong>
          </span>
        </div>

        {/* Card 2: Arm Circumference */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 text-left">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-1">Lingkar Lengan</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white font-display">{currentArm}</span>
            <span className="text-sm font-semibold text-slate-400">cm</span>
          </div>
          <span className="text-[10px] text-slate-400 block mt-2">
            Fokus: hipertrofi trisep & bisep
          </span>
        </div>

        {/* Card 3: Chest Circumference */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 text-left">
          <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-1">Lingkar Dada</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white font-display">{currentChest}</span>
            <span className="text-sm font-semibold text-slate-400">cm</span>
          </div>
          <span className="text-[10px] text-slate-400 block mt-2">
            Fokus: memperlebar upper lats
          </span>
        </div>

        {/* Card 4: Weight Loss Progress Bar */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 text-left flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono font-bold text-slate-400 block mb-1">Progres Berat Target</span>
            <span className="text-xl font-extrabold text-white font-display">{progressPercent}%</span>
          </div>

          <div className="mt-3">
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <span className="text-[9px] text-slate-500 font-mono mt-1 block">
              Sejak entri pertama: {initialWeight}kg
            </span>
          </div>
        </div>
      </div>

      {/* Graphical Dashboard & Historical logs split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Graph Card */}
        <div className="lg:col-span-8 bg-slate-900/40 p-6 rounded-3xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-850">
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500 animate-pulse" />
              Grafik Perkembangan Berat Badan
            </h3>
            <span className="text-xs text-slate-400 font-mono">Semua Periode (kg)</span>
          </div>

          {renderSvgChart()}
        </div>

        {/* History Card list */}
        <div className="lg:col-span-4 bg-slate-900/40 p-6 rounded-3xl border border-slate-800/80 flex flex-col justify-between max-h-[350px] lg:max-h-[unset]">
          <div>
            <div className="pb-2 border-b border-slate-850 mb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Histori Timbangan</h3>
            </div>
            <div className="space-y-2.5 overflow-y-auto max-h-[220px] pr-1">
              {logs.slice().reverse().map((log) => (
                <div
                  key={log.id}
                  className="bg-slate-950/80 p-3 rounded-xl border border-slate-900 flex items-center justify-between transition-all hover:bg-slate-950"
                >
                  <div className="flex items-center space-x-2.5">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <div>
                      <span className="text-xs font-mono font-bold text-slate-300 block">{log.date}</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Lgn: {log.armCircumference}cm | Dd: {log.chestCircumference}cm
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-bold font-mono text-blue-400 bg-blue-600/10 px-2 py-0.5 rounded-md">
                      {log.weight} kg
                    </span>
                    <button
                      onClick={() => handleDeleteLog(log.id)}
                      className="p-1 rounded text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-slate-500 text-center font-mono border-t border-slate-850 pt-2.5 mt-4">
            Data tersimpan lokal di peramban Anda.
          </div>
        </div>
      </div>
    </div>
  );
}
