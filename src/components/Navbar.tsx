/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Dumbbell, Menu, X, Code } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onCtaClick: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, onCtaClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "muscles", label: "Muscle Guide" },
    { id: "workout", label: "Workout Plan" },
    { id: "progress", label: "Progress" },
    { id: "nutrition", label: "Nutrition" },
    { id: "calculator", label: "Calculator" },
    { id: "dev", label: "DB Schema", icon: Code },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0F172A]/90 backdrop-blur-lg border-b border-[#334155] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Dumbbell className="h-4.5 w-4.5 text-white animate-pulse" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
              MuscleGuide <span className="text-blue-500 font-extrabold">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3 text-sm font-medium">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-350 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "text-blue-400 border-b-2 border-blue-500 px-1 rounded-none font-semibold"
                      : "text-[#CBD5E1] hover:text-white hover:bg-white/5"
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={onCtaClick}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-bold shadow-lg shadow-blue-900/20 transition-all cursor-pointer hover:scale-102 active:scale-95"
            >
              Mulai Sekarang
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0F172A]/95 backdrop-blur-lg border-b border-[#334155]/80 px-4 pt-2 pb-4 space-y-1 animate-fadeIn">
          {menuItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-[#CBD5E1] hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 border-t border-[#334155]/60 mt-2">
            <button
              onClick={() => {
                onCtaClick();
                setIsOpen(false);
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white text-center py-2.5 rounded-lg font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Mulai Sekarang
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
