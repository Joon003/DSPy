import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Rule {
  name: string;
  passed: boolean;
  description?: string;
}

interface ValidationSummaryProps {
  rules: Rule[];
  accuracy: number;
  iterations: number;
}

export function ValidationSummary({ rules, accuracy, iterations }: ValidationSummaryProps) {
  const passedRules = rules.filter((r) => r.passed);
  const failedRules = rules.filter((r) => !r.passed);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Validation Summary</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className={cn(
              "h-2.5 w-2.5 rounded-full",
              accuracy >= 80 ? "bg-success" : accuracy >= 50 ? "bg-warning" : "bg-destructive"
            )} />
            <span className="font-medium">{accuracy}% Accuracy</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {iterations} iteration{iterations !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Passed Rules */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-foreground">
              Passed Rules ({passedRules.length})
            </span>
          </div>
          <div className="space-y-2">
            {passedRules.length > 0 ? (
              passedRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                  <span>{rule.name}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No rules passed</p>
            )}
          </div>
        </div>

        {/* Failed Rules */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-foreground">
              Failed Rules ({failedRules.length})
            </span>
          </div>
          <div className="space-y-2">
            {failedRules.length > 0 ? (
              failedRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <XCircle className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                  <span>{rule.name}</span>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>All rules passed successfully</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
