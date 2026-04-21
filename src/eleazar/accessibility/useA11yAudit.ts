import { useState } from "react";
import axe from "axe-core";
import type { A11yIssue } from "./types";

export function useA11yAudit() {
  const [issues, setIssues] = useState<A11yIssue[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastRunAt, setLastRunAt] = useState<Date | null>(null);

  const runAudit = async () => {
    setLoading(true);

    const results = await axe.run(document, {
      runOnly: ["wcag2a", "wcag2aa"]
    });

    const formatted: A11yIssue[] = results.violations.map((v) => ({
      id: v.id,
      description: v.description,
      impact: v.impact ?? null,
      nodes: v.nodes.map((n) => ({
        target: n.target.map((t) =>
          typeof t === "string" ? t : JSON.stringify(t)
        ),
        html: n.html
      }))
    }));

    setIssues(formatted);
    setLastRunAt(new Date());
    setLoading(false);
  };

  return { issues, runAudit, loading, lastRunAt };
}