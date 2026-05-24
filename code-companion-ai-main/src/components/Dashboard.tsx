import { useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Play, Trash2, FileCode2, Download, Loader2, Bug, ShieldAlert, Zap, Sparkles } from "lucide-react";
import { ReviewCard } from "@/components/ReviewCard";
import { ScoreRing } from "@/components/ScoreRing";
import { SAMPLE_CODE, generateMockReviews, type Review, type Category } from "@/lib/mock-reviews";
import { cn } from "@/lib/utils";

const LANGUAGES = ["Python", "JavaScript", "TypeScript", "Go", "Rust", "Java", "C++", "Ruby", "PHP"] as const;

const TABS: { id: "all" | Category; label: string; icon: typeof Bug }[] = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "bug", label: "Bugs", icon: Bug },
  { id: "security", label: "Security", icon: ShieldAlert },
  { id: "performance", label: "Performance", icon: Zap },
  { id: "suggestion", label: "Suggestions", icon: Sparkles },
];

export function Dashboard() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<string>("Python");
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [tab, setTab] = useState<"all" | Category>("all");
  const fileRef = useRef<HTMLInputElement>(null);

  const analyze = () => {
    if (!code.trim()) return;
    setLoading(true);
    setReviews(null);
    setTimeout(() => {
      setReviews(generateMockReviews());
      setLoading(false);
    }, 1400);
  };

  const loadSample = () => {
    setCode(SAMPLE_CODE);
    setLanguage("Python");
  };

  const clear = () => {
    setCode("");
    setReviews(null);
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setCode(await f.text());
  };

  const counts = useMemo(() => {
    const c = { high: 0, medium: 0, low: 0, total: 0 };
    reviews?.forEach((r) => {
      c[r.severity]++;
      c.total++;
    });
    return c;
  }, [reviews]);

  const score = useMemo(() => {
    if (!reviews) return 0;
    const penalty = counts.high * 18 + counts.medium * 8 + counts.low * 3;
    return Math.max(10, 100 - penalty);
  }, [reviews, counts]);

  const filtered = useMemo(() => {
    if (!reviews) return [];
    if (tab === "all") return reviews;
    return reviews.filter((r) => r.category === tab);
  }, [reviews, tab]);

  const exportReviews = () => {
    if (!reviews) return;
    const blob = new Blob([JSON.stringify({ language, score, reviews }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "codeguardian-review.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Paste code or upload a file. Get instant AI-generated review feedback.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT — Editor */}
        <div className="rounded-2xl border border-border bg-gradient-card shadow-elegant p-5">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <FileCode2 className="h-4 w-4 text-primary" /> Source
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-9 rounded-lg border border-border bg-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {LANGUAGES.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
              <input ref={fileRef} type="file" accept=".js,.ts,.tsx,.py,.go,.rs,.java,.cpp,.rb,.php,.txt" hidden onChange={onFile} />
              <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                <Upload className="h-4 w-4" /> Upload
              </Button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            placeholder="// Paste your code here…"
            className="w-full h-[440px] font-mono text-sm leading-relaxed rounded-xl bg-background/60 border border-border p-4 resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={analyze} disabled={loading || !code.trim()} className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              {loading ? "Analyzing…" : "Analyze Code"}
            </Button>
            <Button variant="outline" onClick={loadSample}>
              <Sparkles className="h-4 w-4" /> Sample code
            </Button>
            <Button variant="ghost" onClick={clear}>
              <Trash2 className="h-4 w-4" /> Clear
            </Button>
          </div>
        </div>

        {/* RIGHT — Results */}
        <div className="rounded-2xl border border-border bg-gradient-card shadow-elegant p-5 min-h-[560px]">
          {!reviews && !loading && (
            <div className="h-full min-h-[480px] flex flex-col items-center justify-center text-center">
              <div className="h-16 w-16 rounded-2xl bg-gradient-primary inline-flex items-center justify-center shadow-glow animate-float">
                <Sparkles className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">Ready to review</h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-sm">
                Click <span className="text-foreground font-medium">Analyze Code</span> to get AI-powered feedback on bugs, security, and performance.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[480px] flex flex-col items-center justify-center text-center">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="mt-4 text-sm text-muted-foreground">Analyzing your code…</p>
            </div>
          )}

          {reviews && !loading && (
            <>
              <div className="flex flex-wrap items-center gap-4 pb-4 border-b border-border">
                <ScoreRing score={score} />
                <div className="grid grid-cols-3 gap-3 flex-1 min-w-[180px]">
                  <Stat label="High" value={counts.high} tone="destructive" />
                  <Stat label="Medium" value={counts.medium} tone="warning" />
                  <Stat label="Low" value={counts.low} tone="success" />
                </div>
                <Button variant="outline" size="sm" onClick={exportReviews}>
                  <Download className="h-4 w-4" /> Export
                </Button>
              </div>

              <div className="flex flex-wrap gap-1 my-4">
                {TABS.map((t) => {
                  const I = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTab(t.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border transition-colors",
                        active
                          ? "bg-primary/15 text-primary border-primary/40"
                          : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:bg-accent/50"
                      )}
                    >
                      <I className="h-3.5 w-3.5" /> {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                {filtered.length === 0 ? (
                  <p className="text-sm text-muted-foreground py-10 text-center">No issues in this category. </p>
                ) : (
                  filtered.map((r, i) => <ReviewCard key={r.id} review={r} index={i} />)
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: "destructive" | "warning" | "success" }) {
  const toneClass =
    tone === "destructive" ? "text-destructive" : tone === "warning" ? "text-warning" : "text-success";
  return (
    <div className="rounded-xl border border-border bg-background/40 px-3 py-2">
      <div className={cn("text-2xl font-bold leading-none", toneClass)}>{value}</div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
