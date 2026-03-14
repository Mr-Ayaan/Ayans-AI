export interface ContentFormData {
  topic: string;
  description: string;
  platform: "youtube" | "youtube_shorts" | "instagram" | "tiktok" | "linkedin";
  audience: string;
  tone: "professional" | "motivational" | "funny" | "educational" | "informative" | "entertaining";
  language: string;
  country: string;
  keywords: string;
}

export const PLATFORMS = [
  { value: "youtube", label: "YouTube", icon: "🎬" },
  { value: "youtube_shorts", label: "YouTube Shorts", icon: "📱" },
  { value: "instagram", label: "Instagram", icon: "📸" },
  { value: "tiktok", label: "TikTok", icon: "🎵" },
  { value: "linkedin", label: "LinkedIn", icon: "💼" },
] as const;

export const TONES = [
  { value: "entertaining", label: "Entertaining", icon: "🎭" },
  { value: "professional", label: "Professional", icon: "🎯" },
  { value: "motivational", label: "Motivational", icon: "🔥" },
  { value: "funny", label: "Funny", icon: "😂" },
  { value: "educational", label: "Educational", icon: "📚" },
  { value: "informative", label: "Informative", icon: "💡" },
] as const;

export const LANGUAGES = [
  "English",
  "Roman Urdu",
  "Hindi",
  "Arabic",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Turkish",
  "Indonesian",
] as const;

export const COUNTRIES = [
  "Pakistan",
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Saudi Arabia",
  "UAE",
  "Germany",
  "France",
  "Turkey",
  "Indonesia",
  "Brazil",
  "Mexico",
  "South Africa",
] as const;
