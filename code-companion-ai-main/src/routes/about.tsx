import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — CodeGuardian AI" },
      { name: "description", content: "About CodeGuardian AI — our mission to ship safer, faster code." },
      { property: "og:title", content: "About — CodeGuardian AI" },
      { property: "og:description", content: "Our mission: ship safer, faster code with AI-powered reviews." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <div className="h-14 w-14 rounded-2xl bg-gradient-primary inline-flex items-center justify-center shadow-glow mb-6">
        <Shield className="h-7 w-7 text-primary-foreground" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">About <span className="text-gradient">CodeGuardian AI</span></h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        CodeGuardian AI is a developer-first code review assistant. We combine modern reasoning models with deterministic
        static checks to surface the issues a senior engineer would flag — bugs, security flaws, performance regressions,
        and code smells — without the noise that plagues legacy linters.
      </p>
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
        Paste a snippet, upload a file, or wire us into your CI. You get prioritized findings with explanations and
        copy-paste-ready fixes in seconds.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        {[
          { k: "<2s", v: "Average review time" },
          { k: "30+", v: "Languages supported" },
          { k: "OWASP", v: "Top 10 coverage" },
        ].map((s) => (
          <div key={s.v} className="rounded-2xl border border-border bg-gradient-card p-5 text-center shadow-elegant">
            <div className="text-2xl font-bold text-gradient">{s.k}</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Button asChild size="lg" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
          <Link to="/dashboard">Try the Dashboard <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
    </section>
  );
}
