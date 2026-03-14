import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Copy, Check, Download } from "lucide-react";
import { useState, useMemo } from "react";

interface ResultsDisplayProps {
  content: string;
  isStreaming: boolean;
}

interface Section {
  title: string;
  content: string;
}

function parseSections(markdown: string): Section[] {
  const lines = markdown.split("\n");
  const sections: Section[] = [];
  let currentTitle = "";
  let currentLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (currentTitle || currentLines.length > 0) {
        sections.push({ title: currentTitle, content: currentLines.join("\n").trim() });
      }
      currentTitle = line.replace("## ", "").trim();
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }

  if (currentTitle || currentLines.length > 0) {
    sections.push({ title: currentTitle, content: currentLines.join("\n").trim() });
  }

  return sections.filter((s) => s.content.length > 0);
}

function SectionCopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1.5 rounded-md bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
      title="Copy section"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function ResultsDisplay({ content, isStreaming }: ResultsDisplayProps) {
  const [copiedAll, setCopiedAll] = useState(false);

  const sections = useMemo(() => parseSections(content), [content]);

  const handleCopyAll = () => {
    navigator.clipboard.writeText(content);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ayans-ai-content.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!content) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold gradient-text">Generated Content</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Download className="w-4 h-4" /> Download
          </button>
          <button
            onClick={handleCopyAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {copiedAll ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
            {copiedAll ? "Copied!" : "Copy All"}
          </button>
        </div>
      </div>

      {/* Streaming indicator */}
      {isStreaming && (
        <div className="flex items-center gap-2 text-sm text-primary">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Generating...
        </div>
      )}

      {/* Sections */}
      <div className="grid gap-3">
        {sections.map((section, i) => (
          <motion.div
            key={section.title || i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card-gradient rounded-xl border border-border p-5 relative group"
          >
            {/* Section copy button */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <SectionCopyButton text={section.title ? `## ${section.title}\n${section.content}` : section.content} />
            </div>

            {/* Section content */}
            <div className="prose prose-invert prose-sm max-w-none
              prose-headings:font-display prose-headings:gradient-text prose-headings:mt-0 prose-headings:mb-3
              prose-h2:text-lg prose-h2:border-b prose-h2:border-border prose-h2:pb-2
              prose-p:text-secondary-foreground prose-p:leading-relaxed
              prose-li:text-secondary-foreground
              prose-strong:text-foreground
              prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-ol:text-secondary-foreground prose-ul:text-secondary-foreground
            ">
              <ReactMarkdown>{section.title ? `## ${section.title}\n${section.content}` : section.content}</ReactMarkdown>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
