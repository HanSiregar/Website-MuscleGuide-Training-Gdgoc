/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { DB_DOCUMENTATION } from "../data";
import { ShieldCheck, Code, Server, Database, ChevronRight, Copy, Check } from "lucide-react";

export default function DeveloperConsole() {
  const [activeSubTab, setActiveSubTab] = useState<"schema" | "laravel">("schema");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8 text-left animate-fadeIn">
      {/* Intro */}
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
          Pusat Integrasi Database & Developer Docs
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Gunakan skema relasional MySQL dan berkas migrasi Laravel di bawah ini untuk memperluas fungsionalitas platform ke peladen produksi Anda.
        </p>
      </div>

      {/* Selector Subtabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveSubTab("schema")}
          className={`px-5 py-3 font-semibold text-sm border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "schema"
              ? "border-blue-600 text-blue-400 font-extrabold"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Database className="w-4 h-4 text-blue-500" />
          Skema Relasional MySQL
        </button>
        <button
          onClick={() => setActiveSubTab("laravel")}
          className={`px-5 py-3 font-semibold text-sm border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "laravel"
              ? "border-blue-600 text-blue-400 font-extrabold"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Code className="w-4 h-4 text-emerald-400" />
          Migrasi Laravel (PHP)
        </button>
      </div>

      {/* Subtab 1: Relational Schema tables details */}
      {activeSubTab === "schema" && (
        <div className="space-y-6 animate-slideUp">
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex items-start gap-3">
            <Server className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Spesifikasi Arsitektur</span>
              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                {DB_DOCUMENTATION.schemaDescription} Seluruh kunci utama (Primary Key) menggunakan konvensi laravel <code className="bg-slate-950 px-1 py-0.5 rounded text-blue-400 text-[10px] font-mono">id()</code> dengan tipe autoincrement integer lebar bigint unsigned.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DB_DOCUMENTATION.tables.map((table, tIdx) => (
              <div key={tIdx} className="bg-slate-900/40 rounded-3xl border border-slate-800/80 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 border-b border-slate-850 pb-2 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
                    <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">
                      tabel: {table.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {table.description}
                  </p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2">Definisi Kolom Matriks:</span>
                    <div className="bg-slate-950/70 p-3 rounded-2xl border border-slate-900 space-y-2">
                      {table.columns.map((col, cIdx) => (
                        <div key={cIdx} className="flex items-start justify-between text-xs font-mono font-medium gap-3 border-b border-slate-900/60 pb-1 last:border-0 last:pb-0">
                          <span className="text-slate-200 shrink-0">{col.name}</span>
                          <span className="text-blue-400 text-[10px] text-right">{col.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-slate-500 font-mono mt-4 text-right border-t border-slate-850/40 pt-2">
                  Relasi: {table.name === "exercises" ? "FK -> muscles" : table.name === "progress_logs" || table.name === "workout_programs" ? "FK -> users" : "Koleksi Mandiri"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 2: Laravel Migration Codes */}
      {activeSubTab === "laravel" && (
        <div className="space-y-6 animate-slideUp">
          <div className="bg-emerald-950/20 p-5 rounded-2xl border border-emerald-500/10 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Standar Kompabilitas Laravel PHP v10+</span>
              <p className="text-xs text-slate-300 leading-relaxed mt-1">
                Gunakan kode migrasi database php anonim di bawah ini untuk menginisiasi skema SQL yang identik di server target. Eksekusi menggunakan perintah standar <code className="bg-slate-950 px-1 py-0.5 rounded text-emerald-400 text-[10px] font-mono">php artisan migrate</code>.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            {DB_DOCUMENTATION.laravelMigrations.map((migration, mIdx) => (
              <div key={mIdx} className="bg-slate-900/40 rounded-3xl border border-slate-800/80 overflow-hidden">
                {/* Migration Code Header banner */}
                <div className="bg-slate-900 border-b border-slate-800 px-6 py-3.5 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-300 font-mono italic">
                      database/migrations/{migration.filename}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(migration.code, mIdx)}
                    className="p-1 px-3 py-1 bg-slate-950 border border-slate-850 hover:bg-slate-900/10 rounded-lg text-slate-300 hover:text-white flex items-center gap-1.5 text-xs transition active:scale-95 cursor-pointer font-bold font-mono"
                  >
                    {copiedIndex === mIdx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Code
                      </>
                    )}
                  </button>
                </div>

                {/* Preformatted code block */}
                <div className="bg-slate-950 p-6 overflow-x-auto">
                  <pre className="text-xs sm:text-sm font-mono text-emerald-400 leading-relaxed text-left whitespace-pre-wrap select-all">
                    {migration.code}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
