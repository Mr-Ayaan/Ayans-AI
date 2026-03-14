import { ContentFormData } from "@/types/content";

export function buildPrompt(data: ContentFormData): string {
  const platformNames: Record<string, string> = {
    youtube: "YouTube",
    youtube_shorts: "YouTube Shorts",
    instagram: "Instagram (Reels & Posts)",
    tiktok: "TikTok",
    linkedin: "LinkedIn",
  };

  return `You are an expert social media growth AI. Analyze the topic: "${data.topic}" for platform: ${platformNames[data.platform]}.

Language: ${data.language}
Country: ${data.country}
Tone: ${data.tone}
Target Audience: ${data.audience}
Short Description: ${data.description}
Optional Keywords: ${data.keywords || "None"}

Your task:
- Generate viral-ready content optimized for ${platformNames[data.platform]} algorithm and ${data.country} audience
- Maximize predicted reach, engagement, likes, and virality
- All content must be in ${data.language} language
- Account for ${data.country} timezone and local engagement patterns

Generate the following structured output. Use markdown formatting with ## for each section. Each section must be clearly separated:

## 🏆 Viral Titles
Generate 5-10 title options optimized for ${platformNames[data.platform]} algorithm. Titles should include curiosity, emotional triggers, and topic keywords. Number each one. Language: ${data.language}.

## 📝 SEO Optimized Description
Write a compelling, algorithm-friendly description using topic-related keywords. Optimize for ${platformNames[data.platform]} search and discovery. Language: ${data.language}.

## #️⃣ Hashtags
List 20 highly relevant hashtags for ${platformNames[data.platform]}, optimized for ${data.country} and ${data.language}. Mix trending, niche, and topic-specific hashtags.

## 🏷️ SEO Tags
List relevant SEO tags (comma-separated) for maximum discoverability.

## 🎣 Hook (First 2-3 Seconds)
Write 3 catchy hook options for the opening that maximize watch time and engagement. Language: ${data.language}.

## 📢 Call-To-Action
Provide 3-5 CTA suggestions optimized for ${platformNames[data.platform]} engagement (likes, comments, shares, follows).

## 💡 Content Improvement Tips
List 5-7 actionable tips to maximize engagement, reach, likes, and virality on ${platformNames[data.platform]} in ${data.country}.

## 📊 Viral Score
Rate 0-100 based on predicted performance for ${platformNames[data.platform]} in ${data.country}. Format as: **Score: XX/100** followed by detailed reasoning considering algorithm factors, audience size, competition, and trending potential.

## ⏰ Recommended Posting Time
Best days and times to post on ${platformNames[data.platform]} optimized for ${data.country} timezone and peak engagement patterns. Be specific with exact times.

## 🎨 Thumbnail / Visual Idea
Describe a compelling thumbnail or visual concept that maximizes click-through rate. Include color psychology, text overlay suggestions, and composition tips.

## ⏱️ Suggested Content Length
Recommend optimal length for ${platformNames[data.platform]} based on current algorithm preferences and engagement data.

Platform-specific algorithm rules:
${data.platform === "youtube" || data.platform === "youtube_shorts" ? "- YouTube Algorithm: Optimize for watch time, click-through rate, and session duration\n- Titles: curiosity gaps + emotional triggers + keywords\n- Description: front-load keywords, include timestamps, hashtags, CTA\n- Thumbnail: high contrast, expressive faces, 3 words max\n- Hook: pattern interrupt in first 3 seconds\n- Recommend video length based on current algorithm sweet spot" : ""}
${data.platform === "instagram" ? "- Instagram Algorithm: Optimize for saves, shares, and Reel completion rate\n- Captions: short, punchy, use line breaks for readability\n- Hashtags: mix of sizes (large/medium/niche) for maximum reach\n- Hook: visual pattern interrupt in first frame\n- CTA: encourage saves and shares (weighted higher by algorithm)\n- Posting time: optimize for Explore page potential" : ""}
${data.platform === "tiktok" ? "- TikTok Algorithm: Optimize for watch time, completion rate, and re-watches\n- Captions: ultra-short, curiosity-driven\n- Hashtags: trending sounds + niche hashtags\n- Video structure: hook → value → twist/payoff\n- Loop-friendly endings for higher re-watch rate\n- Posting time: consider For You page distribution windows" : ""}
${data.platform === "linkedin" ? "- LinkedIn Algorithm: Optimize for dwell time, comments, and meaningful engagement\n- Post format: hook line → story → insight → CTA question\n- Hashtags: 3-5 professional, topic-relevant\n- Engagement: ask thought-provoking questions\n- Posting time: optimize for professional browsing hours in ${data.country}" : ""}

IMPORTANT: All outputs must be ready to copy and use. Be specific, actionable, and creative. Prioritize emotional engagement, curiosity, and algorithm-friendly formats.`;
}
