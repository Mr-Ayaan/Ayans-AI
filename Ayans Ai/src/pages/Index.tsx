import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp } from "lucide-react";
import ContentForm from "@/components/ContentForm";
import ResultsDisplay from "@/components/ResultsDisplay";
import { ContentFormData } from "@/types/content";
import { buildPrompt } from "@/lib/prompt-builder";

const GENERATE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-viral-content`;

export default function Index() {
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);

  const handleGenerate = useCallback(async (data: ContentFormData) => {
    setResult("");
    setIsLoading(true);
    setIsStreaming(true);

    try {
      const prompt = buildPrompt(data);
      const resp = await fetch(GENERATE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt }],
        }),
      });

      if (!resp.ok || !resp.body) {
        if (resp.status === 429) {
          setResult("⚠️ Rate limit exceeded. Please try again in a moment.");
        } else if (resp.status === 402) {
          setResult("⚠️ Usage limit reached. Please add credits to continue.");
        } else {
          setResult("⚠️ Something went wrong. Please try again.");
        }
        setIsLoading(false);
        setIsStreaming(false);
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let fullText = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullText += content;
              setResult(fullText);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      if (textBuffer.trim()) {
        for (let raw of textBuffer.split("\n")) {
          if (!raw) continue;
          if (raw.endsWith("\r")) raw = raw.slice(0, -1);
          if (raw.startsWith(":") || raw.trim() === "") continue;
          if (!raw.startsWith("data: ")) continue;
          const jsonStr = raw.slice(6).trim();
          if (jsonStr === "[DONE]") continue;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              fullText += content;
              setResult(fullText);
            }
          } catch { /* ignore */ }
        }
      }
    } catch (err) {
      console.error(err);
      setResult("⚠️ Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container max-w-5xl mx-auto py-5 px-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold gradient-text">Ayan's AI</h1>
              <p className="text-xs text-muted-foreground">AI-Powered Viral Content Generator</p>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto py-8 px-4 space-y-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center space-y-3"
        >
          <div className="flex items-center justify-center gap-2 text-primary text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            Maximize Your Reach
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
            Generate <span className="gradient-text">Viral Content</span> in Seconds
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AI-crafted titles, descriptions, hashtags, hooks, and strategies — optimized for any platform, language, and country.
          </p>
        </motion.div>

        {/* Form Card */}
        <div className="card-gradient rounded-xl border border-border p-6 sm:p-8">
          <ContentForm onSubmit={handleGenerate} isLoading={isLoading} />
        </div>

        {/* Results */}
        <ResultsDisplay content={result} isStreaming={isStreaming} />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <div className="container max-w-5xl mx-auto px-4 text-center text-xs text-muted-foreground">
          Built by Ayan Butt 
          
        </div>
      </footer>
    </div>
  );
}
