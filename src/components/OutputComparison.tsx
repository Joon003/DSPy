import { useState } from "react";
import { cn } from "@/lib/utils";

interface OutputComparisonProps {
  beforeOutput: string;
  afterOutput: string;
}

export function OutputComparison({ beforeOutput, afterOutput }: OutputComparisonProps) {
  const [activeView, setActiveView] = useState<"before" | "after">("after");

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Generated Output</h3>
        <div className="inline-flex rounded-lg border border-border bg-muted p-1">
          <button
            onClick={() => setActiveView("before")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeView === "before"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Before
          </button>
          <button
            onClick={() => setActiveView("after")}
            className={cn(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeView === "after"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            After Optimization
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <div className="prose-document whitespace-pre-wrap">
          {activeView === "before" ? beforeOutput : afterOutput}
        </div>
      </div>
    </div>
  );
}
