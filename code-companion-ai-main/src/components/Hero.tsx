import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, ShieldAlert, Bug, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-muted-foreground mb-6 animate-fade-in">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          Powered by next-gen reasoning models
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] animate-fade-up">
          AI-Powered Code Reviews <br className="hidden md:block" />
          <span className="text-gradient">in Seconds</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "100ms" }}>
          Detect bugs, security issues, and performance bottlenecks instantly using AI — no setup, no agents, no waiting.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: "200ms" }}>
          <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
            <Link to="/dashboard">Start Reviewing <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/features"><Play className="h-4 w-4" /> View Demo</Link>
          </Button>
        </div>

        {/* Floating preview */}
        <div className="mt-16 relative max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: "320ms" }}>
          <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-full" aria-hidden />
          <div className="relative glass rounded-2xl p-4 text-left shadow-elegant">
            <div className="flex items-center gap-1.5 px-2 pb-3 border-b border-border">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">auth.py — review</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4 p-3 text-sm">
              <pre className="font-mono text-xs leading-relaxed text-muted-foreground overflow-hidden">
{`def login(user, pw):
  q = "SELECT * FROM u WHERE n='"+user+"'"
  db.execute(q)
  KEY = "sk-prod-9f8e..."
  for i in range(len(r)):
    for j in range(len(r)):
      out.append(r[i])`}
              </pre>
              <div className="space-y-2">
                <Pill icon={ShieldAlert} tone="destructive" title="SQL Injection" />
                <Pill icon={ShieldAlert} tone="destructive" title="Hardcoded secret" />
                <Pill icon={Zap} tone="warning" title="O(n²) loop" />
                <Pill icon={Bug} tone="success" title="Add type hints" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pill({ icon: I, tone, title }: { icon: typeof Bug; tone: "destructive" | "warning" | "success"; title: string }) {
  const cls =
    tone === "destructive"
      ? "bg-destructive/15 text-destructive border-destructive/30"
      : tone === "warning"
        ? "bg-warning/15 text-warning border-warning/30"
        : "bg-success/15 text-success border-success/30";
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${cls}`}>
      <I className="h-3.5 w-3.5" /> {title}
    </div>
  );
}
