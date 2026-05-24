/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MuscleGuide from "./components/MuscleGuide";
import SmartRecommendation from "./components/SmartRecommendation";
import ProgressTracker from "./components/ProgressTracker";
import FitnessCalculator from "./components/FitnessCalculator";
import NutritionGuide from "./components/NutritionGuide";
import DeveloperConsole from "./components/DeveloperConsole";
import AiChatbot from "./components/AiChatbot";
import { MessageSquare, Bot, X, HelpCircle, Dumbbell, Sparkles } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedMuscleId, setSelectedMuscleId] = useState<string | undefined>(undefined);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  // Deep link selectors
  const handleSelectMuscle = (id: string) => {
    setSelectedMuscleId(id);
    setCurrentTab("muscles");
  };

  const handleExploreMuscles = () => {
    setSelectedMuscleId(undefined); // Reset deep link to show general muscle selector lists
    setCurrentTab("muscles");
  };

  const handleStartPlanning = () => {
    setCurrentTab("workout");
  };

  return (
    <div id="app-container" className="min-h-screen flex flex-col bg-[#0F172A] text-white relative overflow-hidden">
      
      {/* Background Glows for the Frosted Glass Theme */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      {/* Sticky Top Navbar */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // If moving between tab, reset deep link muscle selector to let user view everything
          if (tab !== "muscles") setSelectedMuscleId(undefined);
        }}
        onCtaClick={handleStartPlanning}
      />

      {/* Main Container Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative z-10">
        {currentTab === "home" && (
          <Hero 
            onStartPlanning={handleStartPlanning}
            onExploreMuscles={handleExploreMuscles}
            onSelectMuscle={handleSelectMuscle}
          />
        )}

        {currentTab === "muscles" && (
          <MuscleGuide initialMuscleId={selectedMuscleId} />
        )}

        {currentTab === "workout" && (
          <SmartRecommendation />
        )}

        {currentTab === "progress" && (
          <ProgressTracker />
        )}

        {currentTab === "nutrition" && (
          <NutritionGuide />
        )}

        {currentTab === "calculator" && (
          <FitnessCalculator />
        )}

        {currentTab === "dev" && (
          <DeveloperConsole />
        )}
      </main>

      {/* Floating AI Coach Assistant (Slide-out drawer drawer toggler in bottom right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="assistant-trigger"
          onClick={() => setIsAssistantOpen(!isAssistantOpen)}
          className="relative bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-blue-400/20 group"
        >
          {/* Glowing pulse rings */}
          <span className="absolute inset-0 rounded-full border-2 border-blue-500/40 animate-ping opacity-75"></span>
          {isAssistantOpen ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
          
          {/* Mini tooltip popup */}
          <span className="absolute right-14 bg-slate-900 border border-[#334155] text-[10px] text-blue-400 px-2 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
            Tanya Coach AI
          </span>
        </button>
      </div>

      {/* Slide-out Gemini Powered Drawer Panel */}
      {isAssistantOpen && (
        <div id="ai-coach-drawer" className="fixed top-24 right-4 bottom-24 w-full max-w-md bg-[#0F172A]/95 border border-[#334155] backdrop-blur-lg rounded-3xl p-6 shadow-2xl z-50 flex flex-col justify-between overflow-hidden animate-slideUp">
          <div className="flex items-center justify-between border-b border-[#334155]/60 pb-3 mb-4">
            <div className="flex items-center space-x-2.5">
              <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
              <span className="text-sm font-bold font-display text-white">Direct Coach Consultation</span>
            </div>
            <button 
              onClick={() => setIsAssistantOpen(false)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            <AiChatbot />
          </div>
        </div>
      )}

      {/* Footer Section */}
      <footer className="border-t border-[#334155] bg-[#0F172A]/90 backdrop-blur-lg py-12 text-left mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Dumbbell className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold font-display tracking-tight text-white">
                  MuscleGuide <span className="text-blue-500">AI</span>
                </span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-normal max-w-xs">
                Membangun tubuh ideal yang tangguh dengan bimbingan biomekanika latihan, nutrisi akurat, dan teknologi asisten bertenaga AI.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">Layanan Cepat</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => setCurrentTab("home")} className="hover:text-white transition-colors text-left cursor-pointer">Home</button></li>
                <li><button onClick={handleExploreMuscles} className="hover:text-white transition-colors text-left cursor-pointer">Muscle Guide</button></li>
                <li><button onClick={handleStartPlanning} className="hover:text-white transition-colors text-left cursor-pointer">Workout Plan</button></li>
                <li><button onClick={() => setCurrentTab("progress")} className="hover:text-white transition-colors text-left cursor-pointer">Progress Tracker</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">Asupan & Alat</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => setCurrentTab("nutrition")} className="hover:text-white transition-colors text-left cursor-pointer">Rencana Nutrisi</button></li>
                <li><button onClick={() => setCurrentTab("calculator")} className="hover:text-white transition-colors text-left cursor-pointer">Kombinasi Kalkulator</button></li>
                <li><button onClick={() => setCurrentTab("dev")} className="hover:text-white transition-colors text-left cursor-pointer">MySQL Laravel API</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">Mitra Fitness</h4>
              <p className="text-xs text-[#CBD5E1] leading-normal mb-3">
                Terhubung bersama kami untuk memperoleh infografik visual biomekanika olahraga terbaru tiap pekan.
              </p>
              <div className="flex space-x-3 text-slate-500 text-xs">
                <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
                <span>•</span>
                <span className="hover:text-white cursor-pointer transition-colors">YouTube</span>
                <span>•</span>
                <span className="hover:text-white cursor-pointer transition-colors">Facebook</span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#334155]/60 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <span>© 2026 MuscleGuide AI — Powered by Smart Fit Logic</span>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
