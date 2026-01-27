import { TrendingUp, AlertTriangle, RefreshCw } from "lucide-react";

interface MetricsPanelProps {
  accuracy: number;
  topViolatedRule: string | null;
  iterationCount: number;
}

export function MetricsPanel({ accuracy, topViolatedRule, iterationCount }: MetricsPanelProps) {
  return (
    <div className="animate-fade-in">
      <h3 className="text-lg font-semibold text-foreground mb-4">Metrics</h3>
      
      <div className="grid gap-4 md:grid-cols-3">
        {/* Accuracy */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <TrendingUp className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Accuracy</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-semibold text-foreground">{accuracy}</span>
            <span className="text-lg text-muted-foreground">%</span>
          </div>
        </div>

        {/* Top Violated Rule */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Top Violated Rule</span>
          </div>
          <p className="text-sm font-medium text-foreground">
            {topViolatedRule || "None"}
          </p>
        </div>

        {/* Iteration Count */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-muted-foreground mb-2">
            <RefreshCw className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Iterations</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-semibold text-foreground">{iterationCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
