/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Exercise {
  id: string;
  name: string;
  targetMuscle: string;
  level: "Pemula" | "Menengah" | "Lanjutan";
  sets: number;
  reps: string;
  equipment: string;
  steps: string[];
  mistakes: string[];
  imagePlaceholder?: string;
}

export interface MuscleCategory {
  id: string;
  name: string;
  englishName: string;
  description: string;
  function: string;
  benefits: string;
  difficulty: "Mudah" | "Sedang" | "Sulit";
  exercises: Exercise[];
}

export interface UserProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  gender: "Laki-laki" | "Perempuan";
  level: "Pemula" | "Menengah" | "Lanjutan";
  goal: "Membentuk Otot" | "Bulking" | "Cutting" | "Meningkatkan Kekuatan";
}

export interface WorkoutSchedule {
  [key: string]: string; // "Senin" -> "Dada + Tricep"
}

export interface ProgressLog {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number;
  armCircumference: number; // cm
  chestCircumference: number; // cm
  targetWeight: number;
}

export interface NutritionMeal {
  name: string;
  category: "Bulking" | "Cutting" | "Muscle Gain";
  protein: string;
  calories: number;
  benefits: string;
  imageAlt?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai" | "system";
  text: string;
  timestamp: string;
}
