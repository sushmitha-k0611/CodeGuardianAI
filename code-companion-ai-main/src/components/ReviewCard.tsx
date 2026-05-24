import { Bug, ShieldAlert, Zap, Sparkles, Copy, Check } from "lucide-react";
import type { Review, Category, Severity } from "@/lib/mock-reviews";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

const categoryIcon: Record<Category, typeof Bug> = {
  bug: Bug,
  security: ShieldAlert,
  performance: Zap,
  suggestion: Sparkles,
};

const severityStyles: Record<Severity, string> = {
  high: "bg-destructive/15 text-destructive border-destructive/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  low: "bg-success/15 text-success border-success/30",
};

const iconBgByCategory: Record<Category, string> = {
  bug: "bg-destructive/10 text-destructive",
  security: "bg-destructive/10 text-destructive",
  performance: "bg-warning/10 text-warning",
  suggestion: "bg-primary/10 text-primary",
};

export function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [copied, setCopied] = useState(false);
  const Icon = categoryIcon[review.category];

  const copy = () => {
    const text = `${review.title}\n\nExplanation: ${review.explanation}\n\nFix: ${review.fix}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article
      className="group relative rounded-2xl border border-border bg-gradient-card p-5 shadow-elegant hover:border-primary/40 hover:-translate-y-0.5 transition-all animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className={cn("h-10 w-10 rounded-xl inline-flex items-center justify-center shrink-0", iconBgByCategory[review.category])}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold leading-tight">{review.title}</h3>
            <span className={cn("text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border", severityStyles[review.severity])}>
              {review.severity}
            </span>
            {review.line && (
              <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
                line {review.line}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{review.explanation}</p>

          <div className="mt-3 rounded-xl bg-background/60 border border-border p-3">
            <div className="text-[10px] uppercase tracking-wider font-semibold text-primary mb-1">Suggested fix</div>
            <p className="text-sm text-foreground/90 font-mono leading-relaxed">{review.fix}</p>
          </div>

          <div className="mt-3 flex justify-end">
            <Button size="sm" variant="ghost" onClick={copy}>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
