import { Bug, ShieldAlert, Zap, Sparkles } from "lucide-react";

const features = [
  {
    icon: Bug,
    title: "Bug Detection",
    desc: "Catches logic errors, null references, and edge cases before they hit production.",
  },
  {
    icon: ShieldAlert,
    title: "Security Analysis",
    desc: "Scans for SQL injection, XSS, hardcoded secrets, and OWASP Top 10 vulnerabilities.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    desc: "Flags inefficient loops, N+1 queries, and memory leaks with actionable fixes.",
  },
  {
    icon: Sparkles,
    title: "Clean Code Suggestions",
    desc: "Improves naming, structure, and patterns — keeping your codebase maintainable.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Everything a senior reviewer would catch</h2>
        <p className="mt-3 text-muted-foreground">
          Four review surfaces, one click. Built on modern LLM reasoning with deterministic rules.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => {
          const I = f.icon;
          return (
            <div
              key={f.title}
              className="group relative rounded-2xl border border-border bg-gradient-card p-6 shadow-elegant hover:border-primary/40 hover:-translate-y-1 transition-all animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-primary inline-flex items-center justify-center shadow-glow">
                <I className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
