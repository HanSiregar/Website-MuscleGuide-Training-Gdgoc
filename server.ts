/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client lazily to avoid crashing on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// ----------------- API ROUTES -----------------

// API Hello Health Endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    aiEngineActive: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  });
});

// API Live Recommend via Gemini or Local Fallback
app.post("/api/gemini/recommend", async (req, res) => {
  const { age, height, weight, gender, level, goal } = req.body;

  if (!age || !height || !weight || !gender || !level || !goal) {
    return res.status(400).json({ error: "Data fisik tidak lengkap." });
  }

  const ai = getAiClient();
  if (ai) {
    try {
      const prompt = `Anda adalah bimbingan fitness AI personal untuk aplikasi 'MuscleGuide AI'.
Tolong buatkan program latihan mingguan optimal berdasarkan profil pengguna berikut:
- Umur: ${age} tahun
- Tinggi: ${height} cm
- Berat: ${weight} kg
- Jenis Kelamin: ${gender}
- Pengalaman Latihan: ${level}
- Target Utama: ${goal}

Format output harus berupa struktur JSON murni (tanpa pembungkus markdown markdown dan tanpa \`\`\`json ...) yang cocok untuk diparse langsung dengan JSON.parse().
Skema JSON yang harus dikembalikan:
{
  "recommendations": {
    "Senin": "Nama Latihan Hari Senin",
    "Selasa": "Nama Latihan Hari Selasa",
    "Rabu": "Nama Latihan Hari Rabu",
    "Kamis": "Nama Latihan Hari Kamis",
    "Jumat": "Nama Latihan Hari Jumat",
    "Sabtu": "Nama Latihan Hari Sabtu",
    "Minggu": "Nama Latihan Hari Minggu"
  },
  "tips": "Ringkasan tips nutrisi singkat dan motivasi (maksimal 3 kalimat) dari AI."
}

Tolong patuhi struktur ini dan kembalikan instruksi bahasa Indonesia yang profesional.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text?.trim() || "";
      let parsed = JSON.parse(text);
      return res.json(parsed);
    } catch (err: any) {
      console.error("AI recommendation error:", err);
      // Fallback below if parsing fails or request fails
    }
  }

  // Pure Deterministic Fallback system (Smart, tailored to goal + experience)
  // Ensures user gets an beautiful output even if no API key is specified yet.
  const isPemula = level === "Pemula";
  const isStrengthOrGain = goal === "Meningkatkan Kekuatan" || goal === "Membentuk Otot" || goal === "Bulking";

  let schedule: Record<string, string> = {
    Senin: "Istirahat",
    Selasa: "Istirahat",
    Rabu: "Istirahat",
    Kamis: "Istirahat",
    Jumat: "Istirahat",
    Sabtu: "Istirahat",
    Minggu: "Istirahat",
  };

  if (isPemula) {
    if (isStrengthOrGain) {
      schedule = {
        Senin: "Dada + Tricep (Fokus Kekuatan Pendorong)",
        Selasa: "Istirahat Aktif (Peregangan & Ringan)",
        Rabu: "Punggung + Bicep (Fokus Kekuatan Penarik)",
        Kamis: "Istirahat",
        Jumat: "Kaki + Abs (Fokus Lower-Body & Core)",
        Sabtu: "Istirahat",
        Minggu: "Istirahat Total"
      };
    } else { // Cutting / Membentuk Otot Ringan
      schedule = {
        Senin: "Full Body Sirkuit (Intensitas Rendah ke Sedang)",
        Selasa: "Kardio LISS (Jalan Cepat) 30 Menit",
        Rabu: "Full Body Sirkuit (Gerakan Compound)",
        Kamis: "Istirahat",
        Jumat: "Bahu + Lengan + Abs",
        Sabtu: "Kardio LISS (Jalan Cepat/Bersepeda) 45 Menit",
        Minggu: "Istirahat Total"
      };
    }
  } else { // Menengah & Lanjutan
    if (goal === "Bulking" || goal === "Meningkatkan Kekuatan") {
      schedule = {
        Senin: "Dada + Tricep (Push Day - Berat & Compound)",
        Selasa: "Punggung + Bicep (Pull Day - Berat & Sayap)",
        Rabu: "Istirahat Aktif",
        Kamis: "Bahu + Abs (Shoulders Core Strength)",
        Jumat: "Kaki Utama (Quad & Hamstring Heavy Day)",
        Sabtu: "Full Body Power-Pump / Sentuhan Tambahan",
        Minggu: "Istirahat Total"
      };
    } else { // Cutting / Muscle Gain Lebih Terisolasi
      schedule = {
        Senin: "Dada + Bahu Depan + Tricep (Upper Push)",
        Selasa: "Punggung + Bahu Belakang + Bicep (Upper Pull)",
        Rabu: "Kaki Utuh + Abs (Lower Body Circuit)",
        Kamis: "Istirahat & Kardio HIIT 20 Menit",
        Jumat: "Dada Atas + Punggung Lebar (Hypertrophy)",
        Sabtu: "Lengan Total (Bicep/Tricep Supersets) + Abs Core",
        Minggu: "Istirahat Total"
      };
    }
  }

  const tips = `Rekomendasi olahraga dipandu secara otomatis berdasarkan profil tinggi badan ${height}cm dan berat ${weight}kg Anda untuk mencapai target ${goal} (${level}). Untuk hasil optimal, konsumsi protein harian minimal ${Math.round(weight * 1.8)}g dan air putih 3L per hari!`;

  return res.json({
    recommendations: schedule,
    tips: tips,
    source: "local-smart-engine"
  });
});

// Chatbot Endpoint (Trained to be an expert fitness coach)
app.post("/api/gemini/chat", async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Format chat tidak valid." });
  }

  const ai = getAiClient();
  if (ai) {
    try {
      // Map message history
      const genAiContents = messages.map(m => {
        return {
          role: m.sender === "user" ? "user" : "model",
          parts: [{ text: m.text }]
        };
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: genAiContents,
        config: {
          systemInstruction: "Anda adalah 'Coach MuscleGuide AI', pelatih kebugaran bersertifikasi tingkat internasional dan ahli nutrisi yang sangat bersahabat, penuh energi, berpengetahuan luas, dan selalu memotivasi masyarakat Indonesia. Jawab pertanyaan pengguna singkat, padat, dan disertai anjuran sets, reps, atau makanan praktis dalam bahasa Indonesia.",
        }
      });

      return res.json({
         text: response.text || "Halo! Saya Coach MuscleGuide AI. Apakah ada yang bisa saya bantu untuk program latihanmu hari ini?"
      });
    } catch (err: any) {
      console.error("AI chatbot error:", err);
    }
  }

  // Smart Deterministic Chatbot Response when Gemini is not initialized or key is missing
  const lastUserText = messages[messages.length - 1]?.text?.toLowerCase() || "";
  let botReply = "Halo! Saya Coach MuscleGuide AI. Saat ini sistem Gemini sedang berjalan dalam mode offline lokal. Ada yang bisa saya bantu mengenai bicep, squat, suplemen, atau porsi kalori bulking?";

  if (lastUserText.includes("bicep") || lastUserText.includes("lengan")) {
    botReply = "Untuk melatih bicep, Coach merekomendasikan Dumbbell Curl (3 Set x 12 Reps) digabung Hammer Curl untuk memberi ketebalan lengan samping. Jaga siku jangan bergerak maju mundur ya agar bicep-mu benar-benar terkontraksi penuh!";
  } else if (lastUserText.includes("dada") || lastUserText.includes("bench")) {
    botReply = "Sesi latihan dada terbaik selalu diawali gerakan compound seperti Flat Bench Press (4 Set x 8-10 Reps) lalu dilanjut Incline Dumbbell Press untuk dada bagian atas. Selalu rasakan kontraksi dada menjepit di atas!";
  } else if (lastUserText.includes("suplemen") || lastUserText.includes("creatine") || lastUserText.includes("whey")) {
    botReply = "Suplemen itu pendukung yang baik! Whey protein membantu Anda memenuhi protein harian secara cepat praktis, sedangkan Creatine Monohydrate (5 gram/hari) meningkatkan tenaga & hidrasi air sel otot sehingga otot tampak lebih tebal & kuat.";
  } else if (lastUserText.includes("bulking")) {
    botReply = "Fase bulking sukses membutuhkan surplus kalori sehat sekitar 300-500 kalori di atas batas pemeliharaan (TDEE). Tingkatkan asupan karbohidrat kompleks (nasi putih, kentang, oat) serta penuhi protein minimal 1.8g per berat badan Anda!";
  } else if (lastUserText.includes("cutting") || lastUserText.includes("diet")) {
    botReply = "Untuk memangkas lemak (cutting) sambil mempertahankan otot, lakukan defisit kalori ringan (250-400 kalori di bawah TDEE). Tetap angkat beban seberat masa bulking guna memberi sinyal tubuh untuk mengikis lemak, bukan otot!";
  } else if (lastUserText.includes("kaki") || lastUserText.includes("squat")) {
    botReply = "Latihan kaki adalah raja! Barbell Squat mengaktifkan pelepasan hormon pembentuk otot terbesar seluruh tubuh. Coba targetkan 4 Set x 8-12 Reps dengan kontrol turun lambat mendalam (Ass-to-Grass).";
  }

  return res.json({ text: botReply });
});


// ----------------- VITE MIDDLEWARE SETUP -----------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite middlewares
    app.use(vite.middlewares);
  } else {
    // Serve static files from compiled dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MuscleGuide AI Full-Stack Server booted and running on http://localhost:${PORT}`);
  });
}

startServer();
