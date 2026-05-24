import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/Dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CodeGuardian AI" },
      { name: "description", content: "Paste code and get instant AI-powered review feedback." },
      { property: "og:title", content: "Dashboard — CodeGuardian AI" },
      { property: "og:description", content: "Instant AI code reviews in your browser." },
    ],
  }),
  component: Dashboard,
});
