import { createFileRoute } from "@tanstack/react-router";
import { FeaturesSection } from "@/components/FeaturesSection";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — CodeGuardian AI" },
      { name: "description", content: "Bug detection, security analysis, performance optimization, and clean code suggestions." },
      { property: "og:title", content: "Features — CodeGuardian AI" },
      { property: "og:description", content: "Everything a senior code reviewer would catch — in one click." },
    ],
  }),
  component: FeaturesPage,
});

function FeaturesPage() {
  return (
    <div className="bg-gradient-hero">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Built to <span className="text-gradient">catch what humans miss</span></h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Four review surfaces working together, calibrated for noise-free output.
        </p>
      </div>
      <FeaturesSection />
    </div>
  );
}
