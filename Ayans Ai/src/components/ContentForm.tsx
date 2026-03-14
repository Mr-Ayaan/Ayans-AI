import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Sparkles } from "lucide-react";
import { ContentFormData, PLATFORMS, TONES, LANGUAGES, COUNTRIES } from "@/types/content";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ContentFormProps {
  onSubmit: (data: ContentFormData) => void;
  isLoading: boolean;
}

export default function ContentForm({ onSubmit, isLoading }: ContentFormProps) {
  const [form, setForm] = useState<ContentFormData>({
    topic: "",
    description: "",
    platform: "youtube",
    audience: "",
    tone: "entertaining",
    language: "English",
    country: "Pakistan",
    keywords: "",
  });

  const update = (field: keyof ContentFormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.topic.trim() || !form.description.trim() || !form.audience.trim()) return;
    onSubmit(form);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* Topic */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Content Topic *</Label>
        <Input
          placeholder="e.g. How to grow on Instagram in 2026"
          value={form.topic}
          onChange={(e) => update("topic", e.target.value)}
          className="bg-secondary border-border focus:glow-border"
        />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Short Description *</Label>
        <Textarea
          placeholder="Brief overview of your content..."
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="bg-secondary border-border focus:glow-border min-h-[80px]"
        />
      </div>

      {/* Platform */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Platform *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {PLATFORMS.map((p) => (
            <button
              type="button"
              key={p.value}
              onClick={() => update("platform", p.value)}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 justify-center ${
                form.platform === p.value
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              <span>{p.icon}</span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Audience */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Target Audience *</Label>
        <Input
          placeholder="e.g. Aspiring content creators aged 18-35"
          value={form.audience}
          onChange={(e) => update("audience", e.target.value)}
          className="bg-secondary border-border focus:glow-border"
        />
      </div>

      {/* Tone */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Tone</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {TONES.map((t) => (
            <button
              type="button"
              key={t.value}
              onClick={() => update("tone", t.value)}
              className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 justify-center ${
                form.tone === t.value
                  ? "bg-accent text-accent-foreground shadow-lg"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              <span>{t.icon}</span>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Language, Country & Keywords */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Language</Label>
          <Select value={form.language} onValueChange={(v) => update("language", v)}>
            <SelectTrigger className="bg-secondary border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang} value={lang}>{lang}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Country</Label>
          <Select value={form.country} onValueChange={(v) => update("country", v)}>
            <SelectTrigger className="bg-secondary border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Keywords (optional)</Label>
          <Input
            placeholder="growth, viral, engagement"
            value={form.keywords}
            onChange={(e) => update("keywords", e.target.value)}
            className="bg-secondary border-border focus:glow-border"
          />
        </div>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isLoading || !form.topic.trim() || !form.description.trim() || !form.audience.trim()}
        className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all duration-200 disabled:opacity-40"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 animate-spin" />
            Generating Viral Content...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Generate Viral Content
          </span>
        )}
      </Button>
    </motion.form>
  );
}
