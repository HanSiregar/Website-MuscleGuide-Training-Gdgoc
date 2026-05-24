/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, MessageCircle, RefreshCw, Bot, User, Trash2, Heart, HelpCircle, Dumbbell } from "lucide-react";

export default function AiChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("muscle_chat_history");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [
      {
        id: "welcome",
        sender: "ai",
        text: "Halo! Saya Coach MuscleGuide AI. 🏋️ Saya siap membantumu merancang program latihan, pola nutrisi surplus/defisit, serta gerakan biomekanika otot yang aman. Silakan tanyakan materi apa pun, atau klik salah satu topik di bawah!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    localStorage.setItem("muscle_chat_history", JSON.stringify(messages));
  }, [messages]);

  const presetQuestions = [
    { text: "Berapa protein harian bulking?", label: "Protein Bulking" },
    { text: "Bagaimana cara melakukan squat yang benar?", label: "Aturan Squat" },
    { text: "Latihan tersingkat membakar lemak?", label: "Fat Burn" },
    { text: "Bolehkah konsumsi Creatine?", label: "Bahas Creatine" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      // Build full conversation history payload for contextual Gemini response
      const payloadMessages = [...messages, userMsg].map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!response.ok) {
        throw new Error("Chat api failed");
      }

      const data = await response.json();
      
      const aiMsg: ChatMessage = {
        id: "msg-ai-" + Date.now(),
        sender: "ai",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      const errorMsg: ChatMessage = {
        id: "msg-err-" + Date.now(),
        sender: "system",
        text: "Koneksi terganggu. Pastikan API key Anda terpasang di Secrets panel atau coba sekali lagi.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Buka sesi obrolan baru dengan Coach?")) {
      const defaultState: ChatMessage[] = [
        {
          id: "welcome",
          sender: "ai",
          text: "Halo! Saya Coach MuscleGuide AI. 🏋️ Saya siap membantumu merancang program latihan, pola nutrisi surplus/defisit, serta gerakan biomekanika otot yang aman. Silakan tanyakan materi apa pun, atau klik salah satu topik di bawah!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ];
      setMessages(defaultState);
      localStorage.setItem("muscle_chat_history", JSON.stringify(defaultState));
    }
  };

  return (
    <div className="space-y-6 text-left animate-fadeIn">
      {/* Head section */}
      <div className="flex justify-between items-center border-b border-slate-850 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-display flex items-center gap-2">
            <Bot className="w-8 h-8 text-blue-500" />
            AI Gym Coach Assistant
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Konsultasikan gerakan kebugaran harian, strategi suplemen, serta takaran nutrisi protein kapan saja.
          </p>
        </div>

        <button
          onClick={handleClearChat}
          className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-red-400 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold font-mono"
          title="Reset Obrolan"
        >
          <Trash2 className="w-4 h-4" />
          Bersihkan Sesi
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Main Messenger Box */}
        <div className="lg:col-span-8 bg-slate-900/40 rounded-3xl border border-slate-800 flex flex-col justify-between h-[520px] overflow-hidden shadow-xl">
          {/* Header indicator inside Chat */}
          <div className="bg-slate-900 border-b border-slate-850 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
              <div>
                <span className="text-sm font-bold text-white font-display block leading-none">Coach MuscleGuide AI</span>
                <span className="text-[10px] text-slate-400 font-mono">Expert Coach & Nutritionist</span>
              </div>
            </div>
            <span className="text-[10px] font-bold font-mono text-blue-400 bg-blue-600/10 px-2.5 py-1 rounded-full border border-blue-500/10 uppercase">
              Gemini Online
            </span>
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-slate-950/40">
            {messages.map((m) => {
              const isAi = m.sender === "ai";
              const isSystem = m.sender === "system";
              
              if (isSystem) {
                return (
                  <div key={m.id} className="mx-auto max-w-sm text-center bg-red-500/10 text-red-400 py-2 px-3 rounded-lg border border-red-500/10 text-xs font-semibold">
                    {m.text}
                  </div>
                );
              }

              return (
                <div key={m.id} className={`flex gap-3 max-w-[85%] ${isAi ? "mr-auto text-left" : "ml-auto text-right flex-row-reverse"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    isAi ? "bg-blue-600/10 border-blue-500/20 text-blue-400" : "bg-slate-800 border-slate-700 text-slate-200"
                  }`}>
                    {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1">
                    <div className={`p-4 rounded-3xl text-sm leading-relaxed ${
                      isAi 
                        ? "bg-slate-900 text-slate-100 rounded-tl-none border border-slate-800" 
                        : "bg-blue-600 text-white rounded-tr-none"
                    }`}>
                      <p className="whitespace-pre-wrap">{m.text}</p>
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono block px-2">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 mr-auto text-left max-w-[60%]">
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-blue-600/10 border border-blue-500/20 text-blue-400 shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-3xl rounded-tl-none text-xs text-slate-400 font-medium">
                  {/* Skeletons loader */}
                  <div className="flex space-x-1.5 items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-75"></span>
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-150"></span>
                    <span className="text-slate-400 pl-1.5">Coach sedang meracik jawaban...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Form input messaging box */}
          <div className="bg-slate-900 border-t border-slate-850 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex gap-2.5"
            >
              <input
                type="text"
                placeholder="Tulis pesan ke Coach (e.g. Berapa bicep sets harian?)..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={loading}
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3.5 text-sm text-slate-200 placeholder-slate-650 transition-all"
              />
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white p-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-md shadow-blue-900/20 shrink-0"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Topics guidance */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
          <div className="space-y-4 bg-slate-900/30 p-5 rounded-3xl border border-slate-800 flex-1">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" />
              Topik Diskusi Terpopuler
            </span>
            <p className="text-xs text-slate-400 leading-normal mb-4">
              Klik salah satu preset di bawah untuk mencetuskan percakapan spesifik secara cepat dengan asisten Coach AI:
            </p>

            <div className="space-y-2.5">
              {presetQuestions.map((pq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(pq.text)}
                  disabled={loading}
                  className="w-full text-left bg-slate-950/60 hover:bg-slate-950 border border-slate-850/80 hover:border-blue-500/30 p-3.5 rounded-2xl flex items-center justify-between text-xs text-slate-300 font-semibold group transition-all"
                >
                  <span className="group-hover:text-blue-400 truncate">{pq.label}</span>
                  <HelpCircle className="w-4 h-4 text-slate-600 group-hover:text-blue-500 transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/30 p-5 rounded-3xl border border-slate-800 text-left space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">Aturan Etika Asisten:</span>
            <p className="text-xs text-slate-400 leading-relaxed leading-normal">
              Coach AI berfokus memperkuat biomekanika dan meluruskan mitos salah seputar latihan. Selalu konsultasikan program berintensitas ekstrem pada ahli medis lokal jika Anda memiliki cedera bawaan lampau.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
